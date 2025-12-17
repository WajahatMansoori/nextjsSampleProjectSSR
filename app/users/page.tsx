type User = {
    id: number
    name: string
    email: string
  }
  
  export default async function UsersPage() {
    // Fetch users from API (SSR)
    const res = await fetch('http://localhost:3000/api/users')
  
    const users: User[] = await res.json()
  
    return (
      <main style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
        <h1 style={{ marginBottom: '20px', textAlign: 'center' }}>Users List</h1>
  
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <thead style={{ backgroundColor: '#4CAF50', color: 'white' }}>
            <tr>
              <th style={{ padding: '12px', textAlign: 'left' }}>ID</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
            </tr>
          </thead>
  
         
          <tbody>
            {users.map(user => (
              <tr>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    )
  }
  