import { ThreeDotMenuOptionType } from "app/components";

interface SubMenu {
  label: string;
  href: string;
}

export interface SideMenu {
  src: string;
  label: string;
  active: string;
  href: string;
  subMenus?: SubMenu[];
}
export const sideMenus: SideMenu[] = [
  {
    src: "/icons/sidemenus/user.png",
    label: "User",
    active: "/icons/sidemenus/user.png",
    href: "/users",
  },

  {
    src: "/icons/sidemenus/position.png",
    label: "Position",
    active: "/icons/sidemenus/position.png",
    href: "/positions",
  },
  {
    src: "/icons/sidemenus/attendance.png",
    label: "Attendance",
    active: "/icons/sidemenus/attendance.png",
    href: "/attendances",
  },
  {
    src: "/icons/sidemenus/attendance_list.png",
    label: "Attendance List",
    active: "/icons/sidemenus/attendance_list.png",
    href: "/attendances",
  },
];
export const ThreeDotOptions = (isActive: boolean): ThreeDotMenuOptionType[] => [
  {
    key: "edit",
    label: "Edit",
    iconSrc: "/icons/edit.png",
  },
  {
    key: "activation",
    label: isActive ? "Inactive" : "Active", 
    iconSrc: isActive ? "/icons/inactive.png" : "/icons/active.png",
  },
  {
    key: "reset-password",
    label: "Reset Password",
    iconSrc: "/icons/reset-password.png",
  },
];

export const Genders = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
];
export const UserRoles = [
  { value: "staff", label: "Staff" },
  { value: "management", label: "Management" },
  { value: "scanner", label: "Scanner" },
];
