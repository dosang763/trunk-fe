import * as yup from "yup";

export const schema = yup.object().shape({
  oldPassword: yup.string().required("This field is required"),
  newPassword: yup.string().required("This field is required"),
  confirmPassword: yup
    .string()
    .required("This field is required")
    .oneOf([yup.ref("newPassword")], "Passwords must match"),
});
