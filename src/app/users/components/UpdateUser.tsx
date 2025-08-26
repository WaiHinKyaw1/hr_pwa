import {
  Autocomplete,
  FormControl,
  OutlinedInput,
  Stack,
  TextField,
} from "@mui/material";
import {
  UserAPI,
  UserDetailAPIRes,
  UpdateUserAPIReq,
  PositionListAPIRes,
  PositionAPI,
} from "api";
import { FormDialog, FormLabel, SnackbarDataType } from "app/components";
import { Genders, UserRoles } from "data";
import React, { useEffect, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import useSWR from "swr";
import { isValidNumberOnly } from "utils";
interface IFormInput {
  name: string;
  userName: string;
  email: string;
  password: string;
  gender: { label: string; value: string };
  userRole: { label: string; value: string };
  position: Position;
  address: string;
  phone: string;
}
interface UpdateUserProps {
  id?: number | null;
  open?: boolean;
  onClose?: () => void;
  onUpdateSuccess?: (data: UserDetailAPIRes) => void;
}
const UpdateUser = ({
  id,
  open,
  onClose,
  onUpdateSuccess,
}: UpdateUserProps) => {
  const [openOverlayLoading, setOpenOverlayLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<SnackbarDataType>({
    open: false,
  });

  const {
    data: User,
    isLoading: isLoadingUser,
    mutate,
  } = useSWR(
    `/api/users/${id}`,
    id
      ? () => {
          return new Promise<UserDetailAPIRes>(async (resolve, reject) => {
            try {
              const response = await UserAPI.getById(id);
              return resolve(response.data);
            } catch (error) {
              return reject(error);
            }
          });
        }
      : null
  );

  const {
    reset,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>();
  const { data: positions } = useSWR("/api/positions", () => {
    return new Promise<PositionListAPIRes[]>(async (resolve, reject) => {
      try {
        const response = await PositionAPI.getList();
        return resolve(response.data);
      } catch (error) {
        return reject(error);
      }
    });
  });
  useEffect(() => {
    if (User) {
      reset({
        name: User.name,
        userName: User.username,
        email: User.email,
        gender: Genders.find((gender) => gender.value === User.gender),
        userRole: UserRoles.find(
          (userRole) => userRole.value === User.user_role
        ),
        position: User.position,
        address: User.address,
        phone: User.phone,
      });
    }
  }, [User, reset]);

  const onSubmit: SubmitHandler<IFormInput> = async (formData) => {
    try {
      if (formData.name && id) {
        setOpenOverlayLoading(true);
        const reqData: UpdateUserAPIReq = {
          name: formData.name,
          username: formData.userName,
          email: formData.email,
          user_role: formData.userRole?.value,
          gender: formData.gender?.value,
          position_id: formData.position?.id,
          address: formData.address,
          phone: formData.phone,
        };

        const res = await UserAPI.update(id, reqData);
        const res2 = await UserAPI.getById(id);
        setOpenOverlayLoading(false);
        setSnackbar({
          open: true,
          text: res.data.message,
          type: "success",
        });
        await mutate();
        onUpdateSuccess?.(res2.data);
        onClose?.();
      }
    } catch (error: any) {
      setOpenOverlayLoading(false);
      setSnackbar({
        open: true,
        text: JSON.stringify(error?.response?.data?.message || error),
        type: "error",
      });
    }
  };
  return (
    <FormDialog
      title="Update User"
      onSubmit={handleSubmit(onSubmit)}
      handleOnClose={onClose}
      openOverlayLoading={openOverlayLoading}
      snackbar={snackbar}
      handleOnCloseSnackbar={() => setSnackbar({ open: false })}
      formType="update"
      open={open}
      openLoading={isLoadingUser}
    >
      <Stack spacing={1}>
        <FormControl error={!!errors.name}>
          <FormLabel>Name</FormLabel>
          <Controller
            control={control}
            name="name"
            rules={{ required: true }}
            render={({ field }) => (
              <OutlinedInput
                value={field.value || ""}
                onChange={(e) => field.onChange(e.target.value)}
                error={!!errors["name"]}
              />
            )}
          />
        </FormControl>
        <FormControl error={!!errors.userName}>
          <FormLabel required={false}>User Name</FormLabel>
          <Controller
            control={control}
            name="userName"
            rules={{ required: false }}
            render={({ field }) => (
              <OutlinedInput
                value={field.value || ""}
                onChange={(e) => field.onChange(e.target.value)}
                error={!!errors["userName"]}
              />
            )}
          />
        </FormControl>
        <FormControl error={!!errors["email"]}>
          <FormLabel required={false}>Email</FormLabel>
          <Controller
            control={control}
            name="email"
            rules={{ required: false }}
            render={({ field }) => (
              <OutlinedInput
                value={field.value || ""}
                onChange={(e) => field.onChange(e.target.value)}
                error={!!errors["email"]}
              />
            )}
          />
        </FormControl>
        <FormControl error={!!errors["userRole"]}>
          <FormLabel>User Role</FormLabel>
          <Controller
            name="userRole"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Autocomplete
                {...field}
                onChange={(_, item) => {
                  field.onChange(item);
                }}
                value={field.value || null}
                getOptionLabel={(option) => option?.label ?? ""}
                isOptionEqualToValue={(option, value) =>
                  option?.value === value?.value
                }
                options={UserRoles}
                renderOption={(props, option) => {
                  return (
                    <li {...props} key={option.label}>
                      {option.label}
                    </li>
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    error={!!errors["userRole"]}
                    variant="outlined"
                    placeholder="Please choose user role"
                  />
                )}
                clearIcon
              />
            )}
          />
        </FormControl>
        <FormControl error={!!errors["position"]}>
          <FormLabel>Position</FormLabel>
          <Controller
            name="position"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Autocomplete
                options={positions || []}
                value={field.value || null}
                getOptionLabel={(option) => option.name}
                onChange={(_, newValue) => {
                  field.onChange(newValue);
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    error={!!errors.position}
                    placeholder="Select Choose station"
                  />
                )}
              />
            )}
          />
        </FormControl>
        <FormControl error={!!errors["gender"]}>
          <FormLabel required={true}>Gender</FormLabel>
          <Controller
            name="gender"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <Autocomplete
                {...field}
                onChange={(_, item) => {
                  field.onChange(item);
                }}
                value={field.value || null}
                getOptionLabel={(option) => option?.label ?? ""}
                isOptionEqualToValue={(option, value) =>
                  option?.value === value?.value
                }
                options={Genders}
                renderOption={(props, option) => {
                  return (
                    <li {...props} key={option.label}>
                      {option.label}
                    </li>
                  );
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    error={!!errors["gender"]}
                    variant="outlined"
                    placeholder="Please choose gender"
                  />
                )}
                clearIcon
              />
            )}
          />
        </FormControl>
        <FormControl error={!!errors["address"]}>
          <FormLabel required={false}>Address</FormLabel>
          <Controller
            control={control}
            name="address"
            rules={{ required: false }}
            render={({ field }) => (
              <OutlinedInput
                value={field.value || ""}
                onChange={(e) => field.onChange(e.target.value)}
                error={!!errors["address"]}
              />
            )}
          />
        </FormControl>
        <FormControl error={!!errors["phone"]}>
          <FormLabel required={false}>Phone</FormLabel>
          <Controller
            control={control}
            name="phone"
            rules={{ required: false }}
            render={({ field }) => (
              <OutlinedInput
                value={field.value || ""}
                onChange={(e) => {
                  const inputValue = e.target.value;
                  if (isValidNumberOnly(inputValue)) {
                    field.onChange(inputValue);
                  }
                }}
                error={!!errors["phone"]}
              />
            )}
          />
        </FormControl>
      </Stack>
    </FormDialog>
  );
};

export default UpdateUser;
