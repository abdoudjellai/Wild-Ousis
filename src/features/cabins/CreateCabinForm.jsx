import styled from "styled-components";

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import {useEditCabin} from './useEditCabin' ;
import { Textarea } from "../../ui/Textarea";
import { useForm } from "react-hook-form";
import {
  useQueryClient,
} from "@tanstack/react-query";
import FormRow from "../../ui/FormRow";
import { useAddCabin } from "./useAddCabin";

const Label = styled.label`
  font-weight: 500;
`;

function CreateCabinForm({ cabin = {} , onCloseModal}) {
  const { isCreating, addCabin } = useAddCabin();
  const { isEditing, editCabin } = useEditCabin();

  const { id: editId, ...editValues } = cabin;
  const isEditMode = Boolean(editId);

  const { register, handleSubmit, reset, getValues, formState } = useForm({
    defaultValues: isEditMode ? editValues : {},
  });
  
  const { errors } = formState;
  const isWorking = isCreating || isEditing;
  function onSubmit(data) {
    console.log("image", data);
    const image = typeof data.image === "string" ? data.image : data.image[0];
    if (isEditMode)
      editCabin(
        { newCabinData: { ...data, image }, id: editId },
        {
          onSuccess: (data) => { 
            reset();
            onCloseModal?.()
          },
        }
      );
    else
      addCabin(
        { ...data, image },
        {
          onSuccess: (data) => {
            reset();
            onCloseModal?.();
          },
        }
      );
  }
  function onError(errors) {}

  return (
    <Form onSubmit={handleSubmit(onSubmit, onError) } type={onCloseModal ? "modal" : "regular"}>
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          {...register("name", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow label="maxCapacity" error={errors?.maxCapacity?.message}>
        <Input
          type="number"
          id="maxCapacity"
          {...register("maxCapacity", {
            required: "This field is required",
            min: {
              value: 1,
              message: "Capacity should be at least 1 ",
            },
          })}
        />
      </FormRow>

      <FormRow label="regularPrice" error={errors?.regularPrice?.message}>
        <Input
          type="number"
          id="regularPrice"
          {...register("regularPrice", {
            required: "This field is required",
            min: {
              value: 10,
              message: "price  should be at least 10",
            },
          })}
        />
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input
          type="number"
          id="discount"
          defaultValue={0}
          {...register("discount", {
            required: "This field is required",
            validate: (value) =>
              value <= getValues().regularPrice ||
              "Discount should be less than regular price",
          })}
        />
      </FormRow>

      <FormRow label="description" error={errors?.description?.message}>
        <Textarea
          type="number"
          id="description"
          defaultValue=""
          {...register("description", {
            required: "This field is required",
          })}
        />
      </FormRow>

      <FormRow>
        <Label htmlFor="image">Cabin photo</Label>
        <FileInput
          id="image"
          accept="image/*"
          type="file"
          {...register("image", {
              required: isEditMode ? false : "This field is required",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" type="reset" onClick={() =>  onCloseModal?.()}>
          Cancel
        </Button>
        <Button>{isEditMode ? "Edit cabin" : "Add Cabin" }</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;
