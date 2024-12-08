namespace PortailTutoratAPI.Models
{
    public class ApiResponse<T>
    {
        public T? Data { get; set; }
        public int Status { get; set; }

        public ApiResponse(T? data = default, int status = 200)
        {
            Data = data;
            Status = status;
        }
    }

    public class Errors
    {
        private List<string> errors { get; set; }

        public Errors(List<string> _errors)
        {
            errors = _errors;
        }
    }

    public static class ApiResponseHelper
    {
        public static ApiResponse<T> Success<T>(T data, int status = 200)
        {
            return new ApiResponse<T>(data, status);
        }

        public static ApiResponse<Errors> Error(List<string> errors, int status = 400)
        {
            var _errors = new Errors(errors);
            return new ApiResponse<Errors>(_errors, status);
        }
    }
}