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
    src: "/icons/sidemenus/user_black.png",
    label: "User",
    active: "/icons/sidemenus/user_white.png",
    href: "/users",
  },

  {
    src: "/icons/sidemenus/user_black.png",
    label: "Position",
    active: "/icons/sidemenus/user_white.png",
    href: "/positions",
  },
  {
    src: "/icons/sidemenus/order_black.png",
    label: "Attendance",
    active: "/icons/sidemenus/order_white.png",
    href: "/attendances",
  },
  {
    src: "/icons/sidemenus/order_black.png",
    label: "Attendance List",
    active: "/icons/sidemenus/order_white.png",
    href: "/attendances",
  },
];
export const ThreeDotOptions: ThreeDotMenuOptionType[] = [
  {
    key: "edit",
    label: "Edit",
    iconSrc: "/icons/edit.png",
  },
  {
    key: "activation",
    label: "Active",
    iconSrc: "/icons/true.png",
  },
  {
    key: "reset-password",
    label: "Reset Password",
    iconSrc: "/icons/password.png",
  },
];
export const PositionMenuOptions: ThreeDotMenuOptionType[] = [
  {
    key: "edit",
    label: "Edit",
    iconSrc: "/icons/edit.png",
  },
  {
    key: "activation",
    label: "Active",
    iconSrc: "/icons/true.png",
  },
  // No reset-password option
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
