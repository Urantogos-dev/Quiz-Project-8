import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const articleId = Number(id);

    if (isNaN(articleId)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    await prisma.articles.delete({
      where: {
        id: articleId,
      },
    });

    return NextResponse.json(
      {
        message: "Deleted successfully",
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      {
        error: "Failed to delete article",
      },
      {
        status: 500,
      },
    );
  }
}
