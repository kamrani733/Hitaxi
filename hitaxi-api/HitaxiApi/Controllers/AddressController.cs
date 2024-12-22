using System.Text.RegularExpressions;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
namespace HitaxiApi.Controllers
{
  [ApiController]
  [Route("api/[controller]")]
  [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
  
  public class AddressController : ControllerBase
  {

  }
}
