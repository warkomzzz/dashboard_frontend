import { useAuth } from '../composables/useAuth';
import config from './config';
import { Data } from '@/interfaces/data';

const { user } = useAuth();
const fetchData = async (params: Object) => {
  const res = await $fetch<Data>(`${config.BASE_URL_API}/datas/users/data`, {
    headers: {
      Authorization: `Bearer ${user.value.token}`,
    },
    params,
  });
  return res;
};

export { fetchData };
