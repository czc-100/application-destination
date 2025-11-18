import React, { useState, useEffect } from 'react';
import './UserStatusForm.css';

interface UserStatusFormProps {
  userId: string;
}

interface UserResponse {
  employeeInfo: {
    name: string;
    role: string;
  };
  status: {
    enabled: boolean;
    active: boolean;
    passwordNeverExpires: boolean;
    groups: string[];
  };
}

const UserStatusForm: React.FC<UserStatusFormProps> = ({ userId }) => {
  const [userData, setUserData] = useState<UserResponse | null>(null);
  const [formData, setFormData] = useState({
    enabled: false,
    active: false,
    passwordNeverExpires: false,
    groups: [] as string[],
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchUserData = async () => {
      const response = await fetch(`/api/users/${userId}`);
      const data: UserResponse = await response.json();
      setUserData(data);
      setFormData(data.status);
    };
    fetchUserData();
  }, [userId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validateForm = () => {
    const newErrors: any = {};
    if (!formData.enabled) newErrors.enabled = 'Enabled status is required';
    if (!formData.active) newErrors.active = 'Active status is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Submit form data
    }
  };

  if (!userData) return <div>Loading...</div>;

  return (
    <form onSubmit={handleSubmit}>
      <label>
        <input
          type="radio"
          name="enabled"
          value="true"
          checked={formData.enabled}
          onChange={handleChange}
        />
        Enabled
      </label>
      <label>
        <input
          type="radio"
          name="enabled"
          value="false"
          checked={!formData.enabled}
          onChange={handleChange}
        />
        Disabled
      </label>
      {errors.enabled && <span>{errors.enabled}</span>}

      <label>
        <input
          type="radio"
          name="active"
          value="true"
          checked={formData.active}
          onChange={handleChange}
        />
        Active
      </label>
      <label>
        <input
          type="radio"
          name="active"
          value="false"
          checked={!formData.active}
          onChange={handleChange}
        />
        Inactive
      </label>
      {errors.active && <span>{errors.active}</span>}

      {userData.employeeInfo.role === 'admin' && (
        <>
          <label>
            <input
              type="checkbox"
              name="passwordNeverExpires"
              checked={formData.passwordNeverExpires}
              onChange={handleChange}
            />
            Password Never Expires
          </label>

          <label>
            Groups:
            <select
              name="groups"
              multiple
              value={formData.groups}
              onChange={handleChange}
            >
              {/* Options should be populated based on available groups */}
            </select>
          </label>
        </>
      )}

      <button type="submit">Submit</button>
    </form>
  );
};

export default UserStatusForm;