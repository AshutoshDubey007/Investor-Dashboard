import deals from "@/data/deals.json";

export const getDeals = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(deals);
    }, 500); // simulate API delay
  });
};

export const getFilteredDeals = async (filters: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let result = [...deals];

      // Filter by industry
      if (filters.industry) {
        result = result.filter(
          (d) => d.industry === filters.industry
        );
      }

      // Sort by ROI
      if (filters.sort === "roi") {
        result.sort((a, b) => b.roi - a.roi);
      }

      resolve(result);
    }, 500);
  });
};