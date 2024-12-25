// File: Exceptions/EntityNotFoundException.cs
using System;

namespace HitaxiApi.Exceptions
{
    // Custom exception for entity not found
    public class EntityNotFoundException : Exception
    {
        public EntityNotFoundException(string message)
            : base(message) { }

        public EntityNotFoundException(string message, Exception innerException)
            : base(message, innerException) { }
    }
}
