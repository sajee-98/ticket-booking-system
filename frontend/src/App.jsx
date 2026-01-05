import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/home/Home';
import Signup from './pages/signup/Signup';
import Signin from './pages/signin/Signin';
import Events from './pages/events/Events';
import CreateEvent from './pages/createEvent/CreateEvent';
import EventDetails from './pages/eventDetails/EventDetails';
import EditEvent from './pages/editEvent/EditEvent';
import Bookings from './pages/bookings/Bookings';
import BookingDetails from './pages/bookingDetails/BookingDetails';
import Profile from './pages/profile/Profile';
import EditProfile from './pages/editProfile/EditProfile';
import ProfileSettings from './pages/profileSettings/ProfileSettings';
import ManageUsers from './pages/manageUsers/ManageUsers';
import Promos from './pages/promos/Promos';
import PromoDetails from './pages/promoDetails/PromoDetails';
import CreatePromo from './pages/createPromo/CreatePromo';
import EditPromo from './pages/editPromo/EditPromo';
import ManageEvents from './pages/manageEvents/ManageEvents';
import ManageBookings from './pages/manageBookings/ManageBookings';
import AdminDashboard from './pages/adminDashboard/AdminDashboard';
import Error404 from './pages/errors/Error404';

import Unauthorized from './pages/errors/Unauthorized';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />

        <Route path="/events" element={<Events />} />
        <Route path="/events/create" element={<CreateEvent />} />

        <Route path="/event/:eventId" element={<EventDetails />} />
        <Route path="/event/:eventId/edit" element={<EditEvent />} />

        <Route path="/bookings" element={<Bookings />} />
        <Route path="/booking/:bookingId" element={<BookingDetails />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/profile/settings" element={<ProfileSettings />} />

        <Route path="/manage/users" element={<ManageUsers />} />

        <Route path="/promos" element={<Promos />} />
        <Route path="/promo/:promoCode" element={<PromoDetails />} />
        <Route path="/promos/create" element={<CreatePromo />} />
        <Route path="/promo/:promoCode/edit" element={<EditPromo />} />

        <Route path="/manage/events" element={<ManageEvents />} />
        <Route path="/manage/bookings" element={<ManageBookings />} />

        <Route path="/admin" element={<AdminDashboard />} />

        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route path="*" element={<Error404 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
