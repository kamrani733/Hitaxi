export const categoryColors: Record<string, { bg: string; text: string }> = {
  General: {
    bg: "bg-blue-100",
    text: "text-blue-800"
  },
  Account: {
    bg: "bg-green-100",
    text: "text-green-800"
  },
  Service: {
    bg: "bg-purple-100",
    text: "text-purple-800"
  },
  Payment: {
    bg: "bg-orange-100",
    text: "text-orange-800"
  },
  Technical: {
    bg: "bg-red-100",
    text: "text-red-800"
  },
  Other: {
    bg: "bg-gray-100",
    text: "text-gray-800"
  }
};

export const getCategoryColor = (category: string) => {
  return categoryColors[category] || categoryColors.Other;
}; 