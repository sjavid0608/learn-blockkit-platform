import { prisma } from '@/lib/db/client';
import { logAction, AUDIT_ACTIONS } from '@/lib/logging/audit';

export async function GET(req: Request) {
  try {
    const rules = await prisma.automationRule.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return Response.json(rules);
  } catch (error) {
    console.error('Error fetching automation rules:', error);
    return Response.json({ error: 'Failed to fetch rules' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const rule = await prisma.automationRule.create({
      data: {
        name: body.name,
        description: body.description,
        trigger: body.trigger,
        condition: JSON.stringify(body.condition || {}),
        action: body.action,
        targets: JSON.stringify(body.targets || []),
        schedule: body.schedule,
        isActive: body.isActive ?? true
      }
    });

    await logAction({
      action: AUDIT_ACTIONS.RULE_CREATED,
      details: { ruleName: rule.name, trigger: rule.trigger }
    });

    return Response.json(rule, { status: 201 });
  } catch (error) {
    console.error('Error creating automation rule:', error);
    return Response.json({ error: 'Failed to create rule' }, { status: 500 });
  }
}
