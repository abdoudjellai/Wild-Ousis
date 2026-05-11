import { QueryClient, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditCabin } from "../../services/apiCabins";
import { updateSetting as updateSettingApi } from "../../services/apiSettings";

export function useUpdateSetting() {
  const querycClient = useQueryClient(); 
    const { isLoading: isUpdating, mutate: updateSetting} = useMutation({
        mutationFn: updateSettingApi, 
    
        onSuccess: () => {
          toast.success("setting edited successfully");
          querycClient.invalidateQueries({ queryKey: ["settings"] });
          
        },
    
        onError: (error) => {
          toast.error(error.message);
        },  
      });

return {isUpdating, updateSetting }
}