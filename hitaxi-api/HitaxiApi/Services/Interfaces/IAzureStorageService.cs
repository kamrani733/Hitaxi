public interface IAzureStorageService
{
    Task DeleteFileAsync(string fileName);
    Task<string> UploadFileAsync(Stream fileStream, string fileName);
}
