import { validateQuery } from "@/lib/validation";
import { sendQueryEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    // 1. Read submitted form data
    const data: unknown = await request.json();

    // 2. Validate submitted data
    const validation = validateQuery(data);

    if (!validation.success) {
      return Response.json(
        {
          success: false,
          message: "Please correct the errors in your form.",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    // 3. Send email using Resend
    await sendQueryEmail(data as Parameters<typeof sendQueryEmail>[0]);

    // 4. Return success response
    return Response.json(
      {
        success: true,
        message: "Your query has been submitted successfully.",
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Query API Error:", error);

    return Response.json(
      {
        success: false,
        message: "Unable to submit your query. Please try again later.",
      },
      { status: 500 }
    );
  }
}