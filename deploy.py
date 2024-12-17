import paramiko
import os
import zipfile

# Azure VM SSH details
vm_ip = os.environ['VM_HOST']
username = os.environ['VM_USERNAME']
password = os.environ['VM_PASSWORD']
api_name = os.environ['API_NAME']
app_name = os.environ['APP_NAME']
bot_name = os.environ['BOT_NAME']
vm_directory = os.environ['VM_DIRECTORY']
env_name = os.environ['ENV_NAME']

# Create an SSH client
ssh = paramiko.SSHClient()
ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())

def create_ssh_client(ip, user, password):
    """Create and return an SSH client configured to use auto-add policy."""
    client = paramiko.SSHClient()
    client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    client.connect(ip, username=user, password=password)
    return client

def run_command(ssh, command):
    """Run command in the same SSH session.""" 
    print(f"Executing command: {command}")
    full_command = f"powershell.exe -ExecutionPolicy Bypass -NoProfile -Command \"{command}\""
    stdin, stdout, stderr = ssh.exec_command(full_command)
    while not stdout.channel.exit_status_ready():  # Wait for the command to complete
        if stdout.channel.recv_ready():
            alldata = stdout.channel.recv(1024).decode()
            prevdata = b"1"
            while prevdata:
                prevdata = stdout.channel.recv(1024).decode()
                alldata += prevdata
            print(alldata.strip())
    err = stderr.read().decode()
    if err:
        print(f"Error: {err}")

def main():
    ssh = create_ssh_client(vm_ip, username, password)
    try:
        commands = [
            "Write-Output 'Running scripts on remote Windows VM'",
            f"Set-Location -Path '{vm_directory}'",
            f"nssm stop '{bot_name}'",
            f"Stop-Website -Name '{api_name}'",
            f"Stop-Website -Name '{app_name}'",
            "git checkout main",
            "git restore .",
            "git pull",
            f"Set-Location -Path '.\\hitaxi-next-app'",
            # Ensure the necessary directory is created before the build step
            "mkdir -p .next/standalone/.next",  # Creating the directory on the VM
            "npm install",
            "npm run build",
            f"Set-Location -Path '..\\hitaxi-api\\HitaxiApi'",
            f"dotnet publish -c Release -p:EnvironmentName={env_name} -o 'bin\\publish'",
            f"nssm start '{bot_name}'",
            f"Start-Website -Name '{api_name}'",
            f"Start-Website -Name '{app_name}'",
            "Write-Output 'Successfully deployed'"
        ]

        combined_commands = '; '.join(commands)
        run_command(ssh, combined_commands)
    finally:
        ssh.close()


if __name__ == "__main__":
    main()
