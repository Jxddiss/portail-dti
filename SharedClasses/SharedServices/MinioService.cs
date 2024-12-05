using Amazon.S3.Model;
using Amazon.S3;

namespace SharedClasses.SharedServices
{
    public class MinioService
    {
        private readonly IAmazonS3 _s3Client;

        // Constructor accepting IAmazonS3
        public MinioService(IAmazonS3 s3Client)
        {
            _s3Client = s3Client;
        }

        // Upload file to MinIO
        public async Task<string> UploadFileAsync(string bucketName, string key, Stream fileStream, string fileName)
        {
            try
            {
                string contentType = MimeTypes.GetMimeType(Path.GetExtension(fileName));

                var request = new PutObjectRequest
                {
                    BucketName = bucketName,
                    Key = key,
                    InputStream = fileStream,
                    ContentType = contentType
                };

                var response = await _s3Client.PutObjectAsync(request);

                // Check if the upload was successful
                Console.WriteLine($"Upload Response: {response.HttpStatusCode}");
                var fileUrl = $"{_s3Client.Config.ServiceURL}{bucketName}/{key}?{DateTime.UtcNow.Ticks}";

                return fileUrl;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error uploading file: {ex.Message}");
            }
            return "";
        }

        public async Task<ListObjectsV2Response> ListFilesAsync(string bucketName)
        {
            var request = new ListObjectsV2Request
            {
                BucketName = bucketName
            };

            return await _s3Client.ListObjectsV2Async(request);
        }
    }
}
