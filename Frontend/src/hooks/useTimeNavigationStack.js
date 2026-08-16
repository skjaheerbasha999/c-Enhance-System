import { useNavigate } from 'react-router-dom';

export default function useTimeNavigationStack() {
  const navigate = useNavigate();

  const getStack = () => {
    try {
      const saved = sessionStorage.getItem('timeNavigationStack');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  };

  const saveStack = (stack) => {
    sessionStorage.setItem('timeNavigationStack', JSON.stringify(stack));
  };

  const pushTimeRoute = (route) => {
    let stack = getStack();
    const index = stack.indexOf(route);
    if (index !== -1) {
      // Truncate the stack to this route to maintain a clean navigation path
      stack = stack.slice(0, index + 1);
    } else {
      stack.push(route);
    }
    saveStack(stack);
  };

  const goBackInTimeStack = (fallbackRoute) => {
    let stack = getStack();
    if (stack.length > 1) {
      // Pop the current route
      stack.pop();
      const previousRoute = stack[stack.length - 1];
      saveStack(stack);
      navigate(previousRoute);
    } else {
      // Stack is empty or has only the current route, fall back to fallbackRoute
      saveStack([]);
      navigate(fallbackRoute);
    }
  };

  return {
    pushTimeRoute,
    goBackInTimeStack,
    getStack
  };
}
