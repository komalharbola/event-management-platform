
import Registration from "../models/Registration.js";

export const getOrganizationRegistrations = async (req, res) => {
  try {
    const { search, eventId, ticketCategoryId } = req.query;

    // Always restrict results to the logged-in organization
    const filter = {
      organization: req.organization._id,
    };

    // Filter by event
    if (eventId) {
      filter.event = eventId;
    }

    // Filter by ticket category
    if (ticketCategoryId) {
      filter.ticketCategoryId = ticketCategoryId;
    }

    // Search by participant name or email
    if (search?.trim()) {
      const escapedSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      const searchRegex = new RegExp(escapedSearch, "i");

      filter.$or = [
        { participantName: searchRegex },
        { participantEmail: searchRegex },
        { registrationId: searchRegex },
      ];
    }

    const registrations = await Registration.find(filter)
      .populate("event", "title startDate location")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: registrations.length,
      registrations,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
