enum Status {
  Active = "active",
  Inactive = "inactive",
  Pending = "pending",
}

type StatusUnion = `${Status}`; // 'active' | 'inactive' | 'pending'

function handleStatus(s: Status) {
  switch (s) {
    case Status.Active:
      break;
    case Status.Inactive:
      break;
    case Status.Pending:
      break;
  }
}
