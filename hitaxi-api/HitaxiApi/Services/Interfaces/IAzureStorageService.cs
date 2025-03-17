using System.IO;
using System.Threading.Tasks;

public interface IAzureStorageService
{
    Task<string> UploadFileAsync(Stream fileStream, string fileName);
}
