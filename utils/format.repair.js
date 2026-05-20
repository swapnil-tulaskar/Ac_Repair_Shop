export const formatRepair = (repair) => {
  return {
    id: repair._id,
    title: repair.title,
    description: repair.description,
    status: repair.status,
    createdAt: repair.createdAt,
    updatedAt: repair.updatedAt
  };
};