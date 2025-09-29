

### 1. User Management

#### Register User
**Request:**
```json
POST /api/users/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "64a1b2c3d4e5f6789012345",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login User
**Request:**
```json
POST /api/users/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "64a1b2c3d4e5f6789012345",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T10:00:00.000Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Get All Users
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64a1b2c3d4e5f6789012345",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T10:00:00.000Z"
    }
  ]
}
```

#### Update User
**Request:**
```json
PUT /api/users/:id
{
  "name": "John Smith",
  "email": "johnsmith@example.com",
  "role": "admin"
}
```

#### Update Password
**Request:**
```json
PATCH /api/users/:id/password
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword123"
}
```

### 2. Category Management

#### Get All Categories
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64a1b2c3d4e5f6789012345",
      "cat_name": "Technology",
      "createdAt": "2023-07-01T10:00:00.000Z",
      "updatedAt": "2023-07-01T10:00:00.000Z",
      "latestPosts": [
        {
          "_id": "64a1b2c3d4e5f6789012346",
          "title": "Latest Tech News",
          "description": "Description of the latest tech news",
          "image": "https://example.com/image.jpg",
          "createdAt": "2023-07-01T11:00:00.000Z",
          "updatedAt": "2023-07-01T11:00:00.000Z"
        }
      ]
    }
  ]
}
```

#### Create Category
**Request:**
```json
POST /api/categories
{
  "cat_name": "Sports"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "cat_name": "Sports",
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

### 3. Post Management

#### Get All Posts
**Response:**
```json
{
  "success": true,
  "data": {
    "posts": [
      {
        "_id": "64a1b2c3d4e5f6789012345",
        "title": "Breaking News Title",
        "description": "Detailed description of the news article",
        "image": "https://example.com/image.jpg",
        "archives": false,
        "category_id": {
          "_id": "64a1b2c3d4e5f6789012346",
          "cat_name": "Technology"
        },
        "profile_id": [
          {
            "_id": "64a1b2c3d4e5f6789012347",
            "profile_pic": "https://example.com/profile.jpg",
            "website_key": "tech-blog"
          }
        ],
        "createdAt": "2023-07-01T10:00:00.000Z",
        "updatedAt": "2023-07-01T10:00:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalPosts": 50,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

#### Create Post
**Request:**
```json
POST /api/posts
{
  "title": "News Article Title",
  "description": "Article description content",
  "image": "https://example.com/image.jpg",
  "archives": false,
  "category_id": "64a1b2c3d4e5f6789012345",
  "profile_id": ["64a1b2c3d4e5f6789012346", "64a1b2c3d4e5f6789012347"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "title": "News Article Title",
    "description": "Article description content",
    "image": "https://example.com/image.jpg",
    "archives": false,
    "category_id": {
      "_id": "64a1b2c3d4e5f6789012345",
      "cat_name": "Technology"
    },
    "profile_id": [
      {
        "_id": "64a1b2c3d4e5f6789012346",
        "profile_pic": "https://example.com/profile.jpg",
        "website_key": "tech-blog"
      }
    ],
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

#### Update Post
**Request:**
```json
PUT /api/posts/:id
{
  "title": "Updated News Title",
  "description": "Updated description",
  "archives": true
}
```

### 4. Profile Management

#### Get All Profiles
**Response:**
```json
{
  "success": true,
  "data": {
    "profiles": [
      {
        "_id": "64a1b2c3d4e5f6789012345",
        "website_key": "tech-blog",
        "profile_pic": "https://example.com/profile.jpg",
        "user_id": {
          "_id": "64a1b2c3d4e5f6789012346",
          "name": "John Doe",
          "email": "john@example.com",
          "role": "user"
        },
        "createdAt": "2023-07-01T10:00:00.000Z",
        "updatedAt": "2023-07-01T10:00:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 3,
      "totalProfiles": 25,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

#### Create Profile
**Request:**
```json
POST /api/profiles
{
  "website_key": "my-blog",
  "profile_pic": "https://example.com/profile.jpg",
  "user_id": "64a1b2c3d4e5f6789012345"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile created successfully",
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "website_key": "my-blog",
    "profile_pic": "https://example.com/profile.jpg",
    "user_id": {
      "_id": "64a1b2c3d4e5f6789012345",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

### 5. Contact Management

#### Submit Contact Form
**Request:**
```json
POST /api/contacts
{
  "name": "Jane Smith",
  "phone": 1234567890,
  "email": "jane@example.com",
  "subject": "Inquiry",
  "message": "Hello, I have a question about your services."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Contact submission received successfully",
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Jane Smith",
    "phone": 1234567890,
    "email": "jane@example.com",
    "subject": "Inquiry",
    "message": "Hello, I have a question about your services.",
    "createdAt": "2023-07-01T10:00:00.000Z"
  }
}
```

#### Get All Contacts
**Response:**
```json
{
  "success": true,
  "data": {
    "contacts": [
      {
        "_id": "64a1b2c3d4e5f6789012345",
        "name": "Jane Smith",
        "phone": 1234567890,
        "email": "jane@example.com",
        "subject": "Inquiry",
        "message": "Hello, I have a question about your services.",
        "createdAt": "2023-07-01T10:00:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 2,
      "totalContacts": 15,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

#### Get Contact Statistics
**Response:**
```json
{
  "success": true,
  "data": {
    "totalContacts": 150,
    "todayContacts": 5,
    "weekContacts": 25,
    "monthContacts": 80,
    "contactsBySubject": [
      {
        "_id": "Inquiry",
        "count": 45
      },
      {
        "_id": "Support",
        "count": 30
      }
    ]
  }
}
```

### 6. Command Management

#### Get All Commands
**Response:**
```json
{
  "success": true,
  "data": {
    "commands": [
      {
        "_id": "64a1b2c3d4e5f6789012345",
        "command": "publish_article",
        "website_id": "tech-blog-001",
        "subject": "New Article Published",
        "profile_id": {
          "_id": "64a1b2c3d4e5f6789012346",
          "profile_pic": "https://example.com/profile.jpg",
          "website_key": "tech-blog",
          "user_id": "64a1b2c3d4e5f6789012347"
        },
        "createdAt": "2023-07-01T10:00:00.000Z",
        "updatedAt": "2023-07-01T10:00:00.000Z"
      }
    ],
    "pagination": {
      "currentPage": 1,
      "totalPages": 4,
      "totalCommands": 35,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

#### Create Command
**Request:**
```json
POST /api/commands
{
  "command": "update_profile",
  "profile_id": "64a1b2c3d4e5f6789012345",
  "website_id": "my-blog-001",
  "subject": "Profile Update Request"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Command created successfully",
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "command": "update_profile",
    "website_id": "my-blog-001",
    "subject": "Profile Update Request",
    "profile_id": {
      "_id": "64a1b2c3d4e5f6789012345",
      "profile_pic": "https://example.com/profile.jpg",
      "website_key": "my-blog",
      "user_id": "64a1b2c3d4e5f6789012346"
    },
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```
