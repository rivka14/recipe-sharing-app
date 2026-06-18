import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from './store';
import { useCurrentUser } from './hooks/useCurrentUser';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoadingScreen from './components/common/LoadingScreen';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import RecipeDetail from './pages/RecipeDetail';
import CreateRecipe from './pages/CreateRecipe';
import EditRecipe from './pages/EditRecipe';
import Profile from './pages/Profile';
import MyLikes from './pages/MyLikes';
import FloatingAIButton from './components/ai/FloatingAIButton';
import ChatDrawer from './components/ai/ChatDrawer';

const App = () => {
  useCurrentUser();
  const isLoading = useSelector((state: RootState) => state.auth.isLoading);

  if (isLoading) return <LoadingScreen />;

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
          <Route path="/profile/:userId" element={<Profile />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/recipes/new" element={<CreateRecipe />} />
            <Route path="/recipes/:id/edit" element={<EditRecipe />} />
            <Route path="/my-likes" element={<MyLikes />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <FloatingAIButton />
      <ChatDrawer />
    </BrowserRouter>
  );
};

export default App;
