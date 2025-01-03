import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';
import { setItem } from '../../utils/storage.service';
import { ITelegramUser } from '../../types/telegram-user.type';

async function TelegramRegister({
  user,
  hash,
}: {
  user: ITelegramUser;
  hash: string;
}) {
  const response = await http.post(ApiRoutes.Telegram, {
    id: user.id,
    firstName: user.first_name,
    lastName: user.last_name,
    userName: user.username,
    languageCode: user.language_code,
    allowsWriteToPm: user.allows_write_to_pm,
    photoUrl: user.photo_url,
    hash: hash,
  });

  if (response.data && response.data.token) {
    setItem('token', response.data.token); // Save token
  }

  return response.data;
}

export { TelegramRegister };
