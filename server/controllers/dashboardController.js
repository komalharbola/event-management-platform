
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

export const getDashboardStats = async (req, res) => {
  try {
    const organizationId = req.organization._id;
    const now = new Date();

    // Get total events created by this organization
    const totalEvents = await Event.countDocuments({
      organization: organizationId,
    });

    // Get published events
    const activeEvents = await Event.countDocuments({
      organization: organizationId,
      status: "published",
    });

    // Get upcoming events
    const upcomingEvents = await Event.countDocuments({
      organization: organizationId,
      startDate: { $gt: now },
    });

    // Get past events
    const pastEvents = await Event.countDocuments({
      organization: organizationId,
      endDate: { $lt: now },
    });

    // Get total registrations
    const totalRegistrations = await Registration.countDocuments({
      organization: organizationId,
    });

    // Get latest 5 registrations
    const recentRegistrations = await Registration.find({
      organization: organizationId,
    })
      .populate("event", "title")
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      stats: {
        totalEvents,
        activeEvents,
        upcomingEvents,
        pastEvents,
        totalRegistrations,
      },
      recentRegistrations,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
