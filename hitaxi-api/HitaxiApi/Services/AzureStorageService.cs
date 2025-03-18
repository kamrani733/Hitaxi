using System;
using System.IO;
using System.Threading.Tasks;
using Azure.Storage;
using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using Azure.Storage.Sas;
using Microsoft.Extensions.Configuration;

public class AzureStorageService : IAzureStorageService
{
    private readonly BlobServiceClient _blobServiceClient;
    private readonly string _containerName;

    public AzureStorageService(IConfiguration configuration)
    {
        var connectionString = configuration["AzureBlobStorage:ConnectionString"];
        _containerName =
            configuration["AzureBlobStorage:ContainerName"]
            ?? throw new ArgumentNullException(
                "AzureBlobStorage:ContainerName configuration is missing."
            );
        _blobServiceClient = new BlobServiceClient(connectionString);
    }

    public async Task DeleteFileAsync(string fileName)
    {
        var blobContainer = _blobServiceClient.GetBlobContainerClient(_containerName);
        var blobClient = blobContainer.GetBlobClient(fileName);

        await blobClient.DeleteIfExistsAsync(DeleteSnapshotsOption.IncludeSnapshots);
    }

    public async Task<string> UploadFileAsync(Stream fileStream, string fileName)
    {
        var containerClient = _blobServiceClient.GetBlobContainerClient(_containerName);
        await containerClient.CreateIfNotExistsAsync(PublicAccessType.None); // No public access

        var blobClient = containerClient.GetBlobClient(fileName);
        var transferOptions = new StorageTransferOptions
        {
            MaximumConcurrency = 4, // Parallel threads
            InitialTransferSize = 1 * 1024 * 1024, // 1MB initial chunk
            MaximumTransferSize = 4 * 1024 * 1024, // 4MB subsequent chunks
        };
        await blobClient.UploadAsync(
            fileStream,
            new BlobUploadOptions { TransferOptions = transferOptions }
        );
        // Generate SAS token with read permission
        var sasBuilder = new BlobSasBuilder
        {
            BlobContainerName = _containerName,
            BlobName = fileName,
            Resource = "b",
            ExpiresOn = DateTimeOffset.UtcNow.AddYears(1),
        };
        sasBuilder.SetPermissions(BlobSasPermissions.Read);

        var sasToken = blobClient.GenerateSasUri(sasBuilder).Query;

        return $"{blobClient.Uri}{sasToken}";
    }
}
