import http from '@/app/core/services/interceptor/index.interceptor';

async function GetUser() {
  try {
    const response = await http.get('/auth/user');
    console.log(response);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export { GetUser };
