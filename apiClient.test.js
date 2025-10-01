const {
    fetchUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser
} = require('./apiClient');

const mockUsers = [
    { id: 1, name: 'User 1', email: 'user1@example.com' },
    { id: 2, name: 'User 2', email: 'user2@example.com' },
];

describe('API Client', () => {
    beforeEach(() => {
        jest.spyOn(global, 'fetch').mockResolvedValue({
            ok: true,
            json: async () => mockUsers,
        });
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    describe('fetchUsers()', () => {
        it('should return an array of users', async () => {
            const users = await fetchUsers();
            expect(Array.isArray(users)).toBe(true);
            expect(users).toHaveLength(2);
            expect(users[0]).toHaveProperty('id');
            expect(users[0]).toHaveProperty('name');
            expect(users[0]).toHaveProperty('email');
        });

        it('should handle HTTP errors', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                status: 404,
            });

            await expect(fetchUsers()).rejects.toThrow('HTTP error! status: 404');
        });
    });

    describe('fetchUserById()', () => {
        it('should return a user object with id, name, and email', async () => {
            const mockUser = { id: 1, name: 'Test User', email: 'test@example.com' };
            global.fetch.mockResolvedValueOnce({
                ok: true,
                json: async () => mockUser,
            });

            const user = await fetchUserById(1);
            expect(user).toEqual(mockUser);
            expect(user).toHaveProperty('id', 1);
            expect(user).toHaveProperty('name', 'Test User');
            expect(user).toHaveProperty('email', 'test@example.com');
        });

        it('should handle HTTP errors for fetchUserById', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                status: 404,
            });

            await expect(fetchUserById(999)).rejects.toThrow('HTTP error! status: 404');
        });
    });

    describe('createUser()', () => {
        it('should return a new user object with an ID', async () => {
            const newUser = { name: 'New User', email: 'new@example.com' };
            const createdUser = { id: 3, ...newUser };
            
            global.fetch.mockResolvedValueOnce({
                ok: true,
                json: async () => createdUser,
            });

            const result = await createUser(newUser);
            expect(result).toEqual(createdUser);
            expect(result).toHaveProperty('id', 3);
            expect(result).toHaveProperty('name', 'New User');
            expect(result).toHaveProperty('email', 'new@example.com');

            // Verify fetch was called with correct parameters
            expect(global.fetch).toHaveBeenCalledWith(
                'https://jsonplaceholder.typicode.com/users',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(newUser),
                }
            );
        });
    });

    describe('updateUser()', () => {
        it('should modify an existing user and return updated data', async () => {
            const updatedUserData = { name: 'Updated User', email: 'updated@example.com' };
            const updatedUser = { id: 1, ...updatedUserData };
            
            global.fetch.mockResolvedValueOnce({
                ok: true,
                json: async () => updatedUser,
            });

            const result = await updateUser(1, updatedUserData);
            expect(result).toEqual(updatedUser);
            expect(result).toHaveProperty('id', 1);
            expect(result).toHaveProperty('name', 'Updated User');

            // Verify fetch was called with correct parameters
            expect(global.fetch).toHaveBeenCalledWith(
                'https://jsonplaceholder.typicode.com/users/1',
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(updatedUserData),
                }
            );
        });
    });

    describe('deleteUser()', () => {
        it('should return a success response', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: true,
                json: async () => ({}),
            });

            const result = await deleteUser(1);
            expect(result).toEqual({ success: true, message: 'User deleted successfully' });

            // Verify fetch was called with correct parameters
            expect(global.fetch).toHaveBeenCalledWith(
                'https://jsonplaceholder.typicode.com/users/1',
                {
                    method: 'DELETE',
                }
            );
        });

        it('should handle HTTP errors for deleteUser', async () => {
            global.fetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
            });

            await expect(deleteUser(1)).rejects.toThrow('HTTP error! status: 500');
        });
    });
});