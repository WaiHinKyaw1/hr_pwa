"use client";
import React from "react";
import {
  Box,
  Dialog,
  DialogContent,
  Divider,
  FormControl,
  FormLabel,
  OutlinedInput,
  Stack,
  Typography,
} from "@mui/material";

import Image from "next/image";
import useSWR from "swr";
import { UserAPI, UserDetailAPIRes } from "api";
import { SnackbarDataType, SnackbarMessage } from "./Message";
import { CloseButton } from "./Button";
import { Loading, OverlayLoading } from "./Loading";
import { useSession } from "next-auth/react";

interface FormDialogProps {
  handleOnClose?: () => void;
  open?: boolean;
  title?: string;
  onSubmit?: () => void;
  openOverlayLoading?: boolean;
  handleOnCloseSnackbar?: () => void;
  style?: React.CSSProperties;
  snackbar?: SnackbarDataType;
  openLoading?: boolean;
}

export default function Profile({
    handleOnClose,
    title,
    openOverlayLoading = false,
    handleOnCloseSnackbar,
    snackbar,
    open = true,
}: FormDialogProps) {
    const { data: session } = useSession();
    const user = session?.user;
    console.log("user", user);
  const { id } = user;
  const { data: users, isLoading } = useSWR(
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
  return (
    <>
      <Dialog
        title={title}
        onClose={handleOnClose}
        open={open}
        PaperProps={{
          sx: {
            height: "100vh",
            maxHeight: "100vh",
            width: "50vw",
            position: "fixed",
            right: 0,
            top: 0,
            margin: 0,
            bottom: 0,
            borderRadius: 0,
          },
        }}
      >
        
        <Stack direction="row" justifyContent="space-between" pl={6} pr={6} style={{ height: 60 }} alignItems="center">
          <Typography style={{ fontSize: 18 }}>{title}</Typography>
          <CloseButton onClick={handleOnClose} />
        </Stack>

        {isLoading ? (
          <Loading  open={true} />
        ) : (
          <DialogContent>
            <Stack direction="row" spacing={2} sx={{ paddingX: 3 }}>
              <Box>
                <Image src="/images/profile.png" alt="" width={50} height={50} style={{ borderRadius: "50%" }} />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <Typography sx={{ fontWeight: 600 }} variant="h2" component="div">
                  {users?.name}
                </Typography>
                <Typography>{users?.position?.name || "-"}</Typography>
              </Box>
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Stack spacing={1} sx={{ paddingX: 3 }}>
              <FormControl>
                <FormLabel>Name</FormLabel>
                <OutlinedInput disabled value={users?.name} />
              </FormControl>
              <FormControl>
                <FormLabel>User Role</FormLabel>
                <OutlinedInput disabled value={users?.user_role} />
              </FormControl>
              <FormControl>
                <FormLabel>Email</FormLabel>
                <OutlinedInput disabled value={users?.email || "-"} />
              </FormControl>
              <FormControl>
                <FormLabel>Address</FormLabel>
                <OutlinedInput disabled value={users?.address || "-"} />
              </FormControl>
              <FormControl>
                <FormLabel>Position</FormLabel>
                <OutlinedInput disabled value={users?.position?.name || "-"} />
              </FormControl>
                <FormControl>
                <FormLabel>Gender</FormLabel>
                <OutlinedInput disabled value={users?.gender || "-"} />
              </FormControl>
              <FormControl>
                <FormLabel>Phone</FormLabel>
                <OutlinedInput disabled value={users?.phone || "-"} />
              </FormControl>
            </Stack>
          </DialogContent>
        )}
      </Dialog>
      {openOverlayLoading ? <OverlayLoading /> : null}
      <SnackbarMessage snackbar={snackbar} handleOnClose={handleOnCloseSnackbar} />
    </>
  );
}
