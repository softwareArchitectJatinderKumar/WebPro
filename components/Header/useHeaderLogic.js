export const useHeaderLogic = () => {
    const title = 'My Awesome App';
  
    const handleLogout = () => {
      // Business logic for logout
      alert('You have logged out!');
    };
  
    return { title, handleLogout };
  };
  