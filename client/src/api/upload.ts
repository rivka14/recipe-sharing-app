import client from './client';

export const uploadImage = async (file: File): Promise<{ url: string; publicId: string }> => {
  const form = new FormData();
  form.append('image', file);
  const { data } = await client.post('/upload/image', form);
  return data;
};
