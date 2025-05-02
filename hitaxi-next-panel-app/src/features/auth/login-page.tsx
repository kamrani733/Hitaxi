import Background from "./components/background";
import LoginForm from "./components/login-form";

const LoginPage = () => {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-white flex items-center">
      <Background />
      <LoginForm />
    </div>
  );
};

export default LoginPage;
