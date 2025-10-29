# Service Provider Feature - Documentation

## Overview
Added comprehensive service provider functionality to HomeCo, allowing users to upload and manage their own services on the platform.

## Features Added

### 1. **User Role System**
- Extended user roles to include `'user'`, `'provider'`, and `'admin'`
- Users can select their role during signup
- Users can change their role anytime from the Profile page
- Role determines available features and navigation options

### 2. **Service Upload (Add Service Page)**
**Route:** `/add-service`

Allows service providers to add new services with the following details:
- **Service Name** (required) - e.g., "Professional Electrician"
- **Category** (required) - Select from predefined categories
- **Description** (required) - Detailed description of the service
- **Price Range** (required) - e.g., "₹500-1,500" or "₹500/hr"
- **Location** (required) - Provider's base location
- **Service Area** (optional) - Coverage area description
- **Experience** (optional) - Years of experience
- **Image URL** (optional) - Service image

**Key Features:**
- Form validation for all required fields
- Automatic capture of provider information (name, email, phone)
- Redirects to "My Services" page after successful submission
- Services stored in Firestore `services` collection
- Services automatically marked as available

### 3. **Service Management (My Services Page)**
**Route:** `/my-services`

Dashboard for providers to manage their services:

**Statistics Cards:**
- Total Services count
- Active Services count
- Total Reviews count

**Service Management:**
- View all services in a responsive grid
- Each service card shows:
  - Service image
  - Name and category
  - Description preview
  - Price and location
  - Rating and reviews
  - Availability status badge

**Actions Available:**
- **Toggle Availability** - Activate/deactivate service listing
- **Edit Service** - Update service details (route prepared)
- **Delete Service** - Remove service permanently (with confirmation)

### 4. **Enhanced Navigation**
**Desktop Menu:**
- "My Services" link (Briefcase icon) - Only for providers
- "Add Service" link (Plus icon) - Only for providers
- Links appear between Dashboard and Profile

**Mobile Menu:**
- Same provider-specific links in mobile drawer
- Icons for better UX

### 5. **Signup Enhancement**
Added role selection during registration:
- Dropdown with two options:
  - "Book Services (Customer)" - Regular user
  - "Offer Services (Service Provider)" - Provider
- Helper text explains the difference
- Auto-redirects based on role:
  - Providers → Add Service page
  - Users → Dashboard

### 6. **Profile Page Enhancement**
Added "Account Type" section:
- Shows current role
- Dropdown to change role
- Updates immediately upon saving
- Helper text explains capabilities

### 7. **Services Page Enhancement**
**Dynamic Service Loading:**
- Fetches both default services AND user-created services from Firestore
- Real-time display of all available services
- Loading state while fetching data
- Enhanced location-based filtering
- Filters only show active services (`available: true`)

## Technical Implementation

### Database Structure (Firestore)

#### `services` Collection
```javascript
{
  id: string,                    // Auto-generated
  name: string,                  // Service name
  description: string,           // Full description
  category: string,              // Category name
  image: string,                 // Image URL
  rating: number,                // Average rating (0-5)
  reviews: number,               // Number of reviews
  price: string,                 // Price range
  available: boolean,            // Availability status
  providerId: string,            // User ID of provider
  providerName: string,          // Provider display name
  providerEmail: string,         // Provider contact email
  providerPhone: string,         // Provider phone number
  location: string,              // Base location
  serviceArea: string,           // Coverage area
  experience: string,            // Experience description
  createdAt: string,             // ISO timestamp
  updatedAt: string              // ISO timestamp
}
```

#### `users` Collection (Updated)
```javascript
{
  uid: string,
  email: string,
  displayName: string,
  phoneNumber: string,
  role: 'user' | 'provider' | 'admin',  // NEW: Role field
  createdAt: string,
  updatedAt: string
}
```

### New Files Created

1. **`src/pages/AddServicePage.tsx`** (289 lines)
   - Form for adding new services
   - Validation and error handling
   - Firestore integration

2. **`src/pages/MyServicesPage.tsx`** (348 lines)
   - Service management dashboard
   - Statistics display
   - CRUD operations for services

### Modified Files

1. **`src/types/index.ts`**
   - Extended `Service` interface with provider fields
   - Updated `User` and `UserProfile` roles

2. **`src/context/AuthContext.tsx`**
   - Updated signup function to accept role parameter
   - Sets user role in Firestore during registration

3. **`src/App.tsx`**
   - Added routes for `/add-service` and `/my-services`
   - Both routes are protected (require authentication)

4. **`src/components/Navbar.tsx`**
   - Added provider-specific navigation links
   - Conditional rendering based on user role
   - Updated both desktop and mobile menus

5. **`src/pages/SignupPage.tsx`**
   - Added role selection dropdown
   - Updated signup flow with role parameter
   - Conditional redirect based on role

6. **`src/pages/ProfilePage.tsx`**
   - Added role selection field
   - Shows account type in profile card
   - Allows role switching

7. **`src/pages/ServicesPage.tsx`**
   - Fetches services from Firestore
   - Combines default and user-created services
   - Enhanced filtering with location support
   - Loading state during data fetch

## User Flow

### For Service Providers:
1. **Signup** → Select "Offer Services (Service Provider)"
2. **Redirected to** → Add Service page
3. **Fill form** → Service details (name, category, price, location, etc.)
4. **Submit** → Service saved to Firestore
5. **Redirected to** → My Services page
6. **Manage** → View, edit, activate/deactivate, or delete services
7. **Navigation** → Access "My Services" and "Add Service" from navbar

### For Regular Users:
1. Services page automatically shows all available services
2. Can see services from both default listings and providers
3. Can filter by category, search, and location
4. Can upgrade to provider role from Profile page

## Security Considerations

- All provider routes are protected (require authentication)
- Services tied to provider UID (prevents unauthorized edits)
- Firestore security rules should be updated to:
  - Allow providers to create services
  - Only allow providers to edit/delete their own services
  - Allow public read access to active services

## Firestore Security Rules (Recommended)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Services collection
    match /services/{serviceId} {
      // Anyone can read active services
      allow read: if resource.data.available == true;
      
      // Only authenticated users with provider role can create
      allow create: if request.auth != null 
        && request.auth.uid == request.resource.data.providerId
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'provider';
      
      // Only the service owner can update or delete
      allow update, delete: if request.auth != null 
        && request.auth.uid == resource.data.providerId;
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Future Enhancements

1. **Edit Service Page** - Full editing capability for existing services
2. **Service Reviews** - Allow customers to rate and review services
3. **Service Requests** - Direct booking system between users and providers
4. **Image Upload** - Direct image upload instead of URL
5. **Provider Dashboard** - Analytics, earnings, bookings
6. **Verification System** - Verify provider credentials
7. **Service Categories Management** - Admin panel for category management
8. **Messaging System** - Direct communication between users and providers
9. **Payment Integration** - Online payment processing
10. **Calendar Integration** - Availability management for providers

## Testing Checklist

- [ ] Sign up as provider
- [ ] Add a new service with all fields
- [ ] View service in "My Services"
- [ ] Toggle service availability
- [ ] Delete a service
- [ ] View service on Services page (public view)
- [ ] Switch role from provider to user and back
- [ ] Filter services by category
- [ ] Search for services
- [ ] Filter by location
- [ ] Mobile responsive testing
- [ ] Error handling (invalid data, network errors)

## Notes

- Services are immediately visible on the Services page once created
- Default services from `services.ts` are still shown alongside user-created services
- Provider contact information is stored with each service for direct communication
- Services can be temporarily deactivated without deletion
- All timestamps use ISO format for consistency
