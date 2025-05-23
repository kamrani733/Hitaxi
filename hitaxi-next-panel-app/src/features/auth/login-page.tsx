import { ModeToggle } from "@/components/partials/components/theme-toggle";
import Background from "./components/background";
import LoginForm from "./components/login-form";

const LoginPage = () => {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-white dark:bg-black flex items-center">
      <div className="absolute z-50 top-[35px] right-5">
        <ModeToggle />
      </div>

      <Background />
      <LoginForm />
    </div>
  );
};

export default LoginPage;
