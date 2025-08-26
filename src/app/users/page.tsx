"use client";
import { TableCell, TableRow } from "@mui/material";
import React, { useMemo, useState } from "react";
import useSWR from "swr";
import {
  AddButton,
  PageContentHeaderBar,
  PageContentHeaderText,
  PageContentWrapper,
  PageHeading,
  SnackbarDataType,
  Table,
  TableHeaderDataType,
  ThreeDotMenu,
} from "app/components";
import { UserAPI, UserDetailAPIRes, UserListAPIRes } from "api/User";
import { getTableRowNo, paginateArr } from "utils";
import PageWrapper from "app/components/Page/PageWrapper";
import { ThreeDotOptions } from "data";
import CreateUser from "./components/CreateUser";
import { errorHandler } from "utils/ErrorHandler";
import UpdateUser from "./components/UpdateUser";

const tableHeaderData: TableHeaderDataType[] = [
  {
    text: "No.",
    style: {
      textAlign: "right",
      width: 45,
    },
  },
  {
    text: "Name",
    style: {
      width: "20%",
    },
  },
  {
    text: "User Role",
    style: {
      width: "20%",
    },
  },
  {
    text: "Position",
    style: {
      width: "20%",
    },
  },
  {
    text: "Address",
    style: {
      width: "20%",
    },
  },
  {
    text: "Phone",
    style: {
      width: "20%",
    },
  },
  {
    text: "Action",
    style: {
      width: "10%",
    },
  },
];

const UserList = () => {
  const [createForm, setCreateForm] = useState<{
    open: boolean;
  }>({
    open: false,
  });
  const [updateForm, setUpdateForm] = useState<{
    open: boolean;
    id?: number | null;
  }>({ open: false });
  const [page, setPage] = useState(1);
  const [openOverlayLoading, setOverlayLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<SnackbarDataType>({
    open: false,
  });
  const {
    data: Users,
    isLoading: gettingUsers,
    mutate,
  } = useSWR("/api/users", () => {
    return new Promise<UserListAPIRes[]>(async (resolve, reject) => {
      try {
        const response = await UserAPI.getList();
        return resolve(response.data);
      } catch (error) {
        return reject(error);
      }
    });
  });

  const tableData = useMemo(() => {
    return Users || [];
  }, [Users]);

  const handleOnClickMenuItem = (key: string, id: number) => {
    if (key === "edit") {
      setUpdateForm({ open: true, id });
    } else if (key === "activation") {
      // setDelConf({ open: true, id: id, name });
    } else if (key === "update-password") {
      // Navigate to the view route with the ID
    }
  };

  const handleOnCreateSuccess = async (newUser: UserDetailAPIRes) => {
    setOverlayLoading(true);
    try {
      await mutate((data) => (data ? [...data, newUser] : [newUser]), {
        revalidate: false,
      });
    } catch (error) {
      errorHandler(error);
    } finally {
      setOverlayLoading(false);
    }
  };
  const handleOnUpdateSuccess = async (updatedUser: UserDetailAPIRes) => {
    try {
      await mutate(
        (data) => data?.map((d) => (d.id == updatedUser.id ? updatedUser : d)),
        { revalidate: false }
      );
    } catch (error) {
      errorHandler(error);
    }
  };
  const paginatedData: UserListAPIRes[] = useMemo(
    () => paginateArr({ data: tableData || [], pageNo: page }),
    [tableData, page]
  );

  const showTableLoading = gettingUsers;

  return (
    <PageWrapper
      openOverlayLoading={openOverlayLoading}
      snackbar={snackbar}
      handleOnCloseSnackbar={() => setSnackbar({ open: false })}
    >
      <PageHeading title="User"></PageHeading>
      <PageContentWrapper>
        <PageContentHeaderBar>
          <PageContentHeaderText>User Listing</PageContentHeaderText>
          <AddButton onClick={() => setCreateForm({ open: true })} />
        </PageContentHeaderBar>
        <Table
          headerData={tableHeaderData}
          totalLength={tableData?.length}
          openLoading={showTableLoading}
          page={page}
          onChangePage={(newPage) => setPage(newPage)}
        >
          {paginatedData.map((rowData, index) => (
            <TableRow key={rowData.id}>
              <TableCell align="right">{getTableRowNo(page, index)}</TableCell>
              <TableCell>{rowData.name}</TableCell>
              <TableCell>{rowData.user_role}</TableCell>
              <TableCell>{rowData.position?.name}</TableCell>
              <TableCell>{rowData.address}</TableCell>
              <TableCell>{rowData.phone}</TableCell>
              <TableCell>
                <ThreeDotMenu
                  options={ThreeDotOptions}
                  onClickMenuItem={(key) =>
                    handleOnClickMenuItem(key, rowData.id)
                  }
                />
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </PageContentWrapper>
      <CreateUser
        open={createForm.open}
        onClose={() => setCreateForm({ open: false })}
        onCreateSuccess={handleOnCreateSuccess}
      />
      <UpdateUser
        id={updateForm.id}
        open={updateForm.open}
        onClose={() => setUpdateForm({ open: false })}
        onUpdateSuccess={handleOnUpdateSuccess}
      />
    </PageWrapper>
  );
};

export default UserList;
