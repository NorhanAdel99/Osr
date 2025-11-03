
export const useCities = () => {
  const cities = ref([]);
  const cities_loading = ref(true);

  const axios = useApi();

  const getCities = async () => {
    cities_loading.value = true;
    try {
      const res = await axios.get('cities');
      if (res.data.key === 'success') {
        cities.value = res.data.data;
      } else {
        console.log(res.data.msg);
      }
    } catch (err) {
      console.error(err);
    } finally {
      cities_loading.value = false;
    }
  };

  return {
    cities,
    cities_loading,
    
    getCities
  };
};
