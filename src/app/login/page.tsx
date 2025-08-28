"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import {
  Box,
  Button,
  FormControl,
  OutlinedInput,
  Typography,
  FormHelperText,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { SnackbarDataType, SnackbarMessage } from "app/components/Message";
import { useRouter } from "next/navigation";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { OverlayLoading } from "app/components/Loading";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import InstallPWAButton from "app/components/InstallPWAButton";
interface IFormInput {
  username: string;
  password: string;
}
const LoginPage = () => {
  const router = useRouter();
  const [openOverlayLoading, setOpenOverlayLoading] = useState<boolean>(false);
  const [snackbar, setSnackbar] = useState<SnackbarDataType>();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const onSubmit: SubmitHandler<IFormInput> = async (formData) => {
    console.log(formData);
    try {
      if (formData.username && formData.password) {
        setOpenOverlayLoading(true);
        const res = await signIn("credentials", {
          username: formData.username,
          password: formData.password,
          callbackUrl: "/",
          redirect: false,
        });
        if (res?.ok) {
          setOpenOverlayLoading(false);
          router.replace("/");
        } else {
          setOpenOverlayLoading(false);
          setSnackbar({
            open: true,
            text: res?.error || "Incorrect User Name & Password ",
            type: "error",
          });
        }
      }
    } catch (error) {
      setOpenOverlayLoading(false);
      console.log(error);
    }
  };
  const handleClickShowPassword = () => setShowPassword((prev) => !prev);
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Box sx={{ position: "absolute", top: 16, right: 16 }}>
        <InstallPWAButton/>
      </Box>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          p: 4,
          width: 500,
          backgroundColor: "white",
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography variant="h5" align="center">
          Login
        </Typography>
        <FormControl error={!!errors["username"]} sx={{ mb: 1 }}>
          <Controller
            name="username"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <OutlinedInput
                placeholder="Enter Your UserName"
                value={field.value || ""}
                onChange={(e) => field.onChange(e.target.value)}
                error={!!errors["username"]}
              />
            )}
          />
          {errors.username && (
            <FormHelperText>Username is required</FormHelperText>
          )}
        </FormControl>

        <FormControl error={!!errors["password"]} sx={{ mb: 1 }}>
          <Controller
            name="password"
            control={control}
            rules={{ required: true }}
            render={({ field }) => (
              <OutlinedInput
                type={showPassword ? "text" : "password"}
                placeholder="Enter Your Password"
                value={field.value || ""}
                onChange={(e) => field.onChange(e.target.value)}
                error={!!errors["password"]}
                endAdornment={
                  <InputAdornment position="end">
                    <IconButton onClick={handleClickShowPassword} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                }
              />
            )}
          />
          {errors.password && (
            <FormHelperText>Password is required</FormHelperText>
          )}
        </FormControl>

        <Button type="submit" variant="contained" color="primary">
          Login
        </Button>
      </Box>
      {openOverlayLoading ? <OverlayLoading /> : null}
      <Box>
        <SnackbarMessage
          snackbar={snackbar}
          handleOnClose={() => setSnackbar({ open: false })}
        />
      </Box>
    </Box>
  );
};

export default LoginPage;
