import { useEffect, useRef, useState } from 'react'

// Values, error messages and submit for a form.
// Calls onValid with the values when getErrors finds nothing to fix.
// onValid may be async, and may return errors of its own, such as a wrong password.
export function useForm(startValues, getErrors, onValid) {
  const form = useRef(null)
  const [values, setValues] = useState(startValues)
  const [errors, setErrors] = useState({})
  const [attempts, setAttempts] = useState(0)

  // After a failed attempt, go to the first field that has to be fixed
  useEffect(() => {
    if (attempts > 0) form.current.querySelector('[aria-invalid]')?.focus()
  }, [attempts])

  function update(field, value) {
    setValues((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => {
      const next = { ...previous, [field]: undefined, form: undefined }
      // "The passwords do not match" is out of date once either of them changes
      if (field === 'password') next.confirm = undefined
      return next
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    let found = getErrors(values)
    if (Object.keys(found).length === 0) found = await onValid(values)
    if (!found) return
    setErrors(found)
    setAttempts((previous) => previous + 1)
  }

  return { form, values, errors, update, handleSubmit }
}
