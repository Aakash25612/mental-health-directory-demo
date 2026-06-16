import { accounts } from '../../data/mockData';

const statusMap = {
  active: 'badge-success',
  past_due: 'badge-danger',
  pending: 'badge-warning',
};

export default function AccountsPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Account Management</h1>
        <p>View and manage professional subscriber accounts</p>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Plan</th>
              <th>Status</th>
              <th>Listings</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => (
              <tr key={account.id}>
                <td><strong>{account.name}</strong></td>
                <td>{account.email}</td>
                <td>{account.plan}</td>
                <td>
                  <span className={`badge ${statusMap[account.status]}`}>
                    {account.status.replace('_', ' ')}
                  </span>
                </td>
                <td>{account.listings}</td>
                <td>{account.joined}</td>
                <td>
                  <button type="button" className="btn btn-ghost btn-sm">View</button>
                  {account.status === 'past_due' && (
                    <button type="button" className="btn btn-ghost btn-sm">Send Reminder</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
