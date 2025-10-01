import databaseService from '../services/databaseService.js';

export const analyticsController = {
  // Get dashboard analytics
  async getAnalytics(req, res, next) {
    try {
      // Get data from all collections
      const [packagesResult, customersResult, bookingsResult, customizedPackagesResult] = await Promise.all([
        databaseService.getAll(databaseService.COLLECTIONS.PACKAGES),
        databaseService.getAll(databaseService.COLLECTIONS.CUSTOMERS),
        databaseService.getAll(databaseService.COLLECTIONS.BOOKINGS),
        databaseService.getAll(databaseService.COLLECTIONS.CUSTOMIZED_PACKAGES)
      ]);

      const analytics = {
        totalPackages: packagesResult.data?.length || 0,
        totalCustomers: customersResult.data?.length || 0,
        totalBookings: bookingsResult.data?.length || 0,
        totalCustomizedPackages: customizedPackagesResult.data?.length || 0,
        recentBookings: bookingsResult.data?.slice(0, 5) || [],
        recentCustomers: customersResult.data?.slice(0, 5) || [],
        topPackages: packagesResult.data?.slice(0, 3) || [],
        bookingStatus: {
          pending: bookingsResult.data?.filter(booking => booking.status === 'pending').length || 0,
          confirmed: bookingsResult.data?.filter(booking => booking.status === 'confirmed').length || 0,
          cancelled: bookingsResult.data?.filter(booking => booking.status === 'cancelled').length || 0
        },
        customizedPackageStatus: {
          pending: customizedPackagesResult.data?.filter(pkg => pkg.status === 'pending').length || 0,
          approved: customizedPackagesResult.data?.filter(pkg => pkg.status === 'approved').length || 0,
          rejected: customizedPackagesResult.data?.filter(pkg => pkg.status === 'rejected').length || 0
        }
      };

      res.json({
        success: true,
        data: analytics,
        error: null
      });
    } catch (error) {
      next(error);
    }
  },

  // Get package statistics
  async getPackageStats(req, res, next) {
    try {
      const packagesResult = await databaseService.getAll(databaseService.COLLECTIONS.PACKAGES);
      const bookingsResult = await databaseService.getAll(databaseService.COLLECTIONS.BOOKINGS);

      const packageStats = packagesResult.data?.map(pkg => {
        const packageBookings = bookingsResult.data?.filter(booking => booking.packageId === pkg.id) || [];
        return {
          id: pkg.id,
          title: pkg.title,
          totalBookings: packageBookings.length,
          revenue: packageBookings.reduce((total, booking) => total + (booking.totalAmount || 0), 0),
          category: pkg.category
        };
      }) || [];

      res.json({
        success: true,
        data: packageStats,
        error: null
      });
    } catch (error) {
      next(error);
    }
  },

  // Get monthly booking trends
  async getBookingTrends(req, res, next) {
    try {
      const bookingsResult = await databaseService.getAll(databaseService.COLLECTIONS.BOOKINGS);
      
      // Group bookings by month
      const monthlyData = {};
      bookingsResult.data?.forEach(booking => {
        const date = new Date(booking.createdAt?.seconds ? booking.createdAt.seconds * 1000 : booking.createdAt);
        const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        
        if (!monthlyData[monthYear]) {
          monthlyData[monthYear] = {
            month: monthYear,
            bookings: 0,
            revenue: 0
          };
        }
        
        monthlyData[monthYear].bookings++;
        monthlyData[monthYear].revenue += booking.totalAmount || 0;
      });

      const trends = Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));

      res.json({
        success: true,
        data: trends,
        error: null
      });
    } catch (error) {
      next(error);
    }
  }
};