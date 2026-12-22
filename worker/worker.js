const DISHES = {
  "1": {
    dish: "עוגת גזר",
    nuts: true,
    answer: "כן — יש בה אגוזי מלך.",
  },
  "2": {
    dish: "סלט ירקות",
    nuts: false,
    answer: "לא — אין בה אגוזים.",
  },
  "3": {
    dish: "פסטה ברוטב פסטו",
    nuts: true,
    answer: "כן — רוטב הפסטו מכיל צנוברים ואגוזים.",
  },
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
    },
  });
}

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    const dishId = url.searchParams.get("dish");

    if (dishId && Object.prototype.hasOwnProperty.call(DISHES, dishId)) {
      return jsonResponse(DISHES[dishId], 200);
    }

    return jsonResponse(
      {
        error: "מנה לא מוכרת — בחרו מספר מנה בין 1 ל-3 (למשל ?dish=1).",
      },
      404
    );
  },
};
