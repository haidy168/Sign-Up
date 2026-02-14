import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useFormik } from "formik";
import * as yup from "yup";

export default function Signup() {
  const Regex = /^(?=.?[A-Z])(?=.?[a-z])(?=.?[0-9])(?=.?[#?!@$%^&*-]).{8,}$/;

  const Formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    validationSchema: yup.object({
      name: yup
        .string()
        .required("name is required")
        .min(3, "name must be at least 3 characters")
        .max(20, "name must be less than 20 characters"),

      email: yup
        .string()
        .email("invalid email format")
        .required("email is required"),

      password: yup
        .string()
        .required("password is required")
        .min(8, "Password must be at least 8 characters")
        .matches(/[A-Z]/, "Must contain at least one uppercase letter")
        .matches(/[a-z]/, "Must contain at least one lowercase letter")
        .matches(/[0-9]/, "Must contain at least one number")
        .matches(/[#?!@$%^&*-]/, "Must contain at least one special character"),
      rePassword: yup
        .string()
        .oneOf([yup.ref("password")], "passwords must match")
        .required("confirm password is required"),

      dateOfBirth: yup.date().required("date of birth is required"),

      gender: yup.string().required("gender is required"),
    }),
    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        <form onSubmit={Formik.handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            value={Formik.values.name}
            onChange={Formik.handleChange}
            onBlur={Formik.handleBlur}
            placeholder="Full Name"
            className="w-full border p-2 rounded-lg"
          />
          {Formik.touched.name && Formik.errors.name && (
            <p className="text-red-500 text-sm">{Formik.errors.name}</p>
          )}

          <input
            type="email"
            name="email"
            value={Formik.values.email}
            onChange={Formik.handleChange}
            onBlur={Formik.handleBlur}
            placeholder="Email"
            className="w-full border p-2 rounded-lg"
          />
          {Formik.touched.email && Formik.errors.email && (
            <p className="text-red-500 text-sm">{Formik.errors.email}</p>
          )}

          <input
            type="password"
            name="password"
            value={Formik.values.password}
            onChange={Formik.handleChange}
            onBlur={Formik.handleBlur}
            placeholder="Password"
            className="w-full border p-2 rounded-lg"
          />
          {Formik.touched.password && Formik.errors.password && (
            <p className="text-red-500 text-sm">{Formik.errors.password}</p>
          )}

          <input
            type="password"
            name="rePassword"
            value={Formik.values.rePassword}
            onChange={Formik.handleChange}
            onBlur={Formik.handleBlur}
            placeholder="Confirm Password"
            className="w-full border p-2 rounded-lg"
          />
          {Formik.touched.rePassword && Formik.errors.rePassword && (
            <p className="text-red-500 text-sm">{Formik.errors.rePassword}</p>
          )}

          <input
            type="date"
            name="dateOfBirth"
            value={Formik.values.dateOfBirth}
            onChange={Formik.handleChange}
            onBlur={Formik.handleBlur}
            className="w-full border p-2 rounded-lg"
          />
          {Formik.touched.dateOfBirth && Formik.errors.dateOfBirth && (
            <p className="text-red-500 text-sm">{Formik.errors.dateOfBirth}</p>
          )}

          <div className="flex gap-4">
            <label>
              <input
                type="radio"
                name="gender"
                value="male"
                onChange={Formik.handleChange}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                onChange={Formik.handleChange}
              />
              Female
            </label>
          </div>
          {Formik.touched.gender && Formik.errors.gender && (
            <p className="text-red-500 text-sm">{Formik.errors.gender}</p>
          )}

          <button
            type="submit"
            disabled={!(Formik.isValid && Formik.dirty) || Formik.isSubmitting}
            className="w-full disabled:cursor-not-allowed disabled:bg-gray-400 bg-blue-600 text-white py-2 rounded-lg cursor-pointer"
            onSubmit={Formik.handleSubmit}
          >
            {Formik.isSubmitting ? (
              <span>
                Creating your account
                <FontAwesomeIcon icon={faSpinner} spin></FontAwesomeIcon>
              </span>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
