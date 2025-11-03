// composables/useSocials.js

export const useSocials = () => {
  const socials = ref([]);
  const socials_loading = ref(true);

  const axios = useApi();

  const getSocials = async () => {
    socials_loading.value = true;
    try {
      const res = await axios.get('/socials');
      if (res.data.key === 'success') {
        socials.value = res.data.data.socials;
      }
    } catch (err) {
      console.error(err);
    } finally {
      socials_loading.value = false;
    }
  };

  return {
    socials,
    socials_loading,
    getSocials
  };
};
