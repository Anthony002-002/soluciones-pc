import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'

const secretKey = process.env.JWT_SECRET || 'supersecret123'
const key = new TextEncoder().encode(secretKey)

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(key)
}

export async function decrypt(input: string): Promise<any> {
  const { payload } = await jwtVerify(input, key, {
    algorithms: ['HS256'],
  })
  return payload
}

export async function getSession(): Promise<{id: string, email: string, role: string, name: string} | null> {
  const session = (await cookies()).get('session')?.value
  if (!session) return null
  try {
    return await decrypt(session) as {id: string, email: string, role: string, name: string}
  } catch (error) {
    return null
  }
}
