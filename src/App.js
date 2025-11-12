import React from 'react';

function App() {
  return (
    <div style={{ padding: '30px', fontFamily: 'Arial', maxWidth: '900px', margin: 'auto' }}>
      <h1>Security Configuration Module</h1>
      <p><strong>Domain:</strong> <code>security.techhaven.com</code></p>
      <p><strong>Purpose:</strong> Centralized access control and audit</p>

      <h2>Permissions Matrix</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', margin: '20px 0' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '12px' }}>Actor</th>
            <th style={{ border: '1px solid #ccc', padding: '12px' }}>View Products</th>
            <th style={{ border: '1px solid #ccc', padding: '12px' }}>Checkout</th>
            <th style={{ border: '1px solid #ccc', padding: '12px' }}>Admin Panel</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ border: '1px solid #ccc', padding: '10px' }}><strong>Guest</strong></td>
            <td style={{ textAlign: 'center' }}>Yes</td>
            <td style={{ textAlign: 'center', color: 'red' }}>No</td>
            <td style={{ textAlign: 'center', color: 'red' }}>No</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid #ccc', padding: '10px' }}><strong>User</strong></td>
            <td style={{ textAlign: 'center' }}>Yes</td>
            <td style={{ textAlign: 'center' }}>Yes</td>
            <td style={{ textAlign: 'center', color: 'red' }}>No</td>
          </tr>
          <tr>
            <td style={{ border: '1px solid #ccc', padding: '10px' }}><strong>Admin</strong></td>
            <td style={{ textAlign: 'center' }}>Yes</td>
            <td style={{ textAlign: 'center' }}>Yes</td>
            <td style={{ textAlign: 'center' }}>Yes</td>
          </tr>
        </tbody>
      </table>

      <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
        <h3>Security Features</h3>
        <ul>
          <li>JWT Authentication</li>
          <li>Role-Based Access Control (RBAC)</li>
          <li>HTTPS + CORS Isolation</li>
          <li>Audit Logs</li>
          <li>Separate Domain for Security</li>
        </ul>
      </div>
    </div>
  );
}

export default App;