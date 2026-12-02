import Button from "../../../ui/Button/Button.jsx";
import { form } from "../../../../data/lang/es/form.js";
import Checkbox from "../../../ui/Form/Checkbox/Checkbox.jsx";
import Icon from "../../../ui/Icon/Icon.jsx";
import Select from "../../../ui/Form/Select/Select.jsx";
import Textarea from "../../../ui/Form/Textarea/Textarea.jsx";
import TextInput from "../../../ui/Form/TextInput/TextInput.jsx";
import styles from "./QuoteForm.module.css";

export default function QuoteForm() {
  return (
    <form
      className={styles.form}
      onSubmit={(event) => event.preventDefault()}
      noValidate
      aria-label={form.label}
    >
      <div>
        <div className={styles.grid}>
          <TextInput
            label={form.fields.name.label}
            name="name"
            placeholder={form.fields.name.placeholder}
            autoComplete="name"
          />
          <TextInput
            label={form.fields.phone.label}
            name="phone"
            type="tel"
            placeholder={form.fields.phone.placeholder}
            autoComplete="tel"
          />
          <TextInput
            label={form.fields.email.label}
            name="email"
            type="email"
            placeholder={form.fields.email.placeholder}
            autoComplete="email"
          />
          <TextInput
            label={form.fields.city.label}
            name="city"
            placeholder={form.fields.city.placeholder}
          />
          <Select
            className={styles.wide}
            label={form.fields.projectType.label}
            name="type"
            defaultValue=""
            placeholder={form.fields.projectType.placeholder}
            options={form.fields.projectType.options}
          />
          <Textarea
            className={styles.wide}
            label={form.fields.description.label}
            hint={form.fields.description.hint}
            name="description"
            rows="3"
            placeholder={form.fields.description.placeholder}
          />
        </div>
        <Checkbox name="privacy" className={styles.privacy}>
          {form.privacyPrefix} <a href="#">{form.privacyLink}</a>
          {form.privacySuffix}
        </Checkbox>
        <Button className={styles.submit} type="submit" arrow>
          {form.submit}
        </Button>
        <p className={styles.note}>
          <Icon name="clock" spaced />
          {form.note}
        </p>
      </div>
    </form>
  );
}
