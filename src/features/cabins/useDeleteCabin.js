import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DeleteCabin  } from "../../services/apiCabins";
import toast from "react-hot-toast";

export function useDeleteCabin() {
const queryClient = useQueryClient();
  const { isLoading: isDeleting, mutate } = useMutation ({
    mutationFn: (id) => DeleteCabin(id),
    onSuccess: () => {
      toast.success("Cabin deleted successfully");  
      queryClient.invalidateQueries({ queryKey: ["cabins"] }); 
    },
    onError: (error) => {
      toast.error(error.mesage)
    }
  });
  return {isDeleting , deleteCabin : mutate}
} 
