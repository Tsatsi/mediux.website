import React, { useState } from 'react'
import useUser from 'lib/useUser'
import Layout from 'components/Layout'
import fetchJson, { FetchError } from 'lib/fetchJson'
import { Button, Group, TextInput } from '@mantine/core'
import { useForm } from '@mantine/form'


interface LoginProps {
  email: string
  password: string
}

export default function Login() {
  // here we just check if user is already logged in and redirect to profile
  const { mutateUser } = useUser({
    redirectTo: '/profile-sg',
    redirectIfFound: true,
  })

  const [errorMsg, setErrorMsg] = useState('')

  const form = useForm({
    initialValues: {
      email: '',
      password: '',
    },
  })

  async function handleSubmit(login: LoginProps) {
    // event.preventDefault()

    const body = {
      username: login.email,
      password: login.password
    }

    try {
      mutateUser(
        await fetchJson('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        })
      )
    } catch (error) {
      if (error instanceof FetchError) {
        setErrorMsg(error.data.message)
      } else {
        console.error('An unexpected error happened:', error)
      }
    }
  }
  return (
    <Layout>
      <div className="login">
        <form onSubmit={form.onSubmit((values) => handleSubmit(values))}
        >
          <TextInput
            label="Email"
            type="email"
            placeholder='your@workemail.com'
            {...form.getInputProps('email')}
          />

          <TextInput
            label="Password"
            type="password"
            {...form.getInputProps('password')}
          />
          <Group position="right" mt="md">
            <Button type="submit">Login</Button>
          </Group>
        </form>
      </div>
      <style jsx>{`
        .login {
          max-width: 21rem;
          margin: 0 auto;
          padding: 1rem;
          border: 1px solid #ccc;
          border-radius: 4px;
        }
      `}</style>
    </Layout>
  )
}

