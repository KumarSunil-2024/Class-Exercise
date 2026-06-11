import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import BookActions from "../flux/BookActions";

const schema = Yup.object({
  title: Yup.string().required("Title required"),
  author: Yup.string().required("Author required"),
  price: Yup.number().required("Price required").positive(),
});

export default function AddBookForm() {
  return (
    <Formik
      initialValues={{ title: "", author: "", price: "" }}
      validationSchema={schema}
      onSubmit={(values, { resetForm }) => {
        BookActions.addBook(values);
        resetForm();
      }}
    >
      <Form>
        <Field name="title" placeholder="Title" />
        <ErrorMessage name="title" />

        <Field name="author" placeholder="Author" />
        <ErrorMessage name="author" />

        <Field name="price" type="number" placeholder="Price" />
        <ErrorMessage name="price" />

        <button type="submit">Add Book</button>
      </Form>
    </Formik>
  );
}