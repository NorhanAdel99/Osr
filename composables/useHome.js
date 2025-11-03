// composables/useHome.js


export const useHome = () => {
  const home = ref([]);
  const home_loading = ref(true);
  const axios = useApi();

  // Fetch home data
  const getHome = async () => {
    home_loading.value = true;
    try {
      const res = await axios.get(`/home`);
      if (res.data.key === "success") {
        home.value = res.data.data;
      } else {
        console.error("Failed to fetch home data");
      }
    } catch (err) {
      console.error(err);
    } finally {
      home_loading.value = false;
    }
  };

  return {
    home,
    home_loading,
    getHome
  };
};
