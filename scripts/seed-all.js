const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

const ADMIN_EMAIL = 'shihabulislam.ugv@gmail.com';
const LEGACY_HASH = '$2b$10$wfd7PCzC/8C1pJlWVSERauyMpkcK/QqeEhdR7oyeH4kKcVzxz8jhy';
const INITIAL_OWNER_HASH = '$2b$10$qFH6GHrHyKuFgKjcWCLDXeDC470DlowVMO3AQuGgxcs/1mbmcgBnm';

async function main() {
  const dataPath = path.join(__dirname, 'initial-data.json');
  if (!fs.existsSync(dataPath)) {
    console.log('No initial-data.json found. Skipping seed.');
    return;
  }

  const { profiles, projects, experiences, academics, skills } = JSON.parse(
    fs.readFileSync(dataPath, 'utf8')
  );

  // 1. Enforce Single Authorized Owner Admin Account (remove any legacy accounts)
  await prisma.user.deleteMany({
    where: { email: { not: ADMIN_EMAIL } },
  });

  const existingOwner = await prisma.user.findUnique({
    where: { email: ADMIN_EMAIL },
  });

  if (!existingOwner) {
    await prisma.user.create({
      data: {
        id: 'cmugphicp0001nz2v7bi9fb1w',
        email: ADMIN_EMAIL,
        password: INITIAL_OWNER_HASH,
      },
    });
    console.log(`Created owner admin user (${ADMIN_EMAIL}).`);
  } else if (existingOwner.password === LEGACY_HASH) {
    await prisma.user.update({
      where: { email: ADMIN_EMAIL },
      data: { password: INITIAL_OWNER_HASH },
    });
    console.log(`Updated owner admin password (${ADMIN_EMAIL}).`);
  } else {
    console.log(`Preserved custom owner admin credentials (${ADMIN_EMAIL}).`);
  }

  // 2. Seed Profile
  if (Array.isArray(profiles) && profiles.length > 0) {
    const p = profiles[0];
    const existingProfile = await prisma.profile.findUnique({ where: { id: "1" } });
    if (!existingProfile) {
      await prisma.profile.create({
        data: {
          id: "1",
          name: p.name || "Shihabul",
          logoUrl: p.logoUrl || "/images/logo.png",
          headlineLine1: p.headlineLine1 || "Pretty is",
          headlineLine2: p.headlineLine2 || "the easy part.",
          shortBio: p.shortBio || "",
          email: p.email || "shihabulislam.ugv@gmail.com",
          aboutText: p.aboutText || "",
          resumeUrl: p.resumeUrl || null,
        },
      });
      console.log('Created initial profile.');
    } else {
      // Preserve custom user edits, only migrate stale legacy defaults to current site copy
      const legacyHead1 = new Set(["", "Digital", "Digital "]);
      const legacyHead2 = new Set(["", "experiences", "Experiences"]);
      const legacyShort = new Set([
        "",
        "Crafting intuitive & engaging interfaces for modern digital products.",
      ]);
      const legacyAbout = new Set([
        "",
        "A passionate UX/UI Designer with 2 years of experience developing live projects and robust case studies at a fast-paced agency.",
      ]);

      await prisma.profile.update({
        where: { id: "1" },
        data: {
          logoUrl: existingProfile.logoUrl || p.logoUrl || "/images/logo.png",
          resumeUrl: existingProfile.resumeUrl || p.resumeUrl || "/uploads/Md_Shihabul_Islam_Resume.pdf",
          headlineLine1: legacyHead1.has((existingProfile.headlineLine1 || "").trim())
            ? p.headlineLine1
            : existingProfile.headlineLine1,
          headlineLine2: legacyHead2.has((existingProfile.headlineLine2 || "").trim())
            ? p.headlineLine2
            : existingProfile.headlineLine2,
          shortBio: legacyShort.has((existingProfile.shortBio || "").trim())
            ? p.shortBio
            : existingProfile.shortBio,
          aboutText: legacyAbout.has((existingProfile.aboutText || "").trim())
            ? p.aboutText
            : existingProfile.aboutText,
        },
      });
      console.log('Preserved and migrated profile copy.');
    }
  }

  // 3. Seed Projects (Preserve any custom user-uploaded thumbnails and case study modifications)
  if (Array.isArray(projects)) {
    await prisma.project.deleteMany({
      where: { slug: { in: ['smartpark-ai-parking-management', 'lovekonnection-dating-app'] } }
    });
    for (const pr of projects) {
      if (pr.slug === 'smartpark-ai-parking-management' || pr.slug === 'lovekonnection-dating-app') continue;

      const existing = await prisma.project.findUnique({
        where: { id: pr.id }
      });

      if (!existing) {
        await prisma.project.create({
          data: {
            id: pr.id,
            title: pr.title,
            slug: pr.slug,
            description: pr.description,
            thumbnail: pr.thumbnail,
            role: pr.role,
            timeline: pr.timeline,
            problem: pr.problem,
            solution: pr.solution,
            externalLink: pr.externalLink,
            caseStudy: pr.caseStudy,
            published: Boolean(pr.published),
            order: pr.order !== undefined ? Number(pr.order) : 0,
            createdAt: pr.createdAt ? new Date(pr.createdAt) : undefined,
          },
        });
      } else {
        // Project exists! NEVER overwrite user's uploaded custom thumbnail (data URLs or custom files),
        // only migrate legacy bundled *-hero.png defaults to official *-cover.png
        const legacyDefaults = [
          '/uploads/atelier-hero.png',
          '/uploads/dealr-hero.png',
          '/uploads/solea-hero.png',
          '/uploads/mauritius-travel-hero.png',
          '/uploads/memorial-moments-hero.png',
          '/uploads/heykind-hero.png',
        ];
        const nextThumb =
          !existing.thumbnail || legacyDefaults.includes(existing.thumbnail)
            ? pr.thumbnail
            : existing.thumbnail;

        await prisma.project.update({
          where: { id: pr.id },
          data: {
            thumbnail: nextThumb,
            order: existing.order !== undefined && existing.order !== null ? existing.order : (pr.order !== undefined ? Number(pr.order) : 0),
          },
        });
      }
    }
    console.log(`Synced ${projects.length} initial projects (protected user custom thumbnails).`);
  }

  // 4. Seed Experience
  if (Array.isArray(experiences)) {
    const existing = await prisma.experience.count();
    if (existing === 0) {
      for (const e of experiences) {
        await prisma.experience.create({
          data: {
            id: e.id,
            role: e.role,
            company: e.company,
            period: e.period,
            description: e.description,
            order: e.order || 0,
          },
        });
      }
      console.log(`Seeded ${experiences.length} experience entries.`);
    } else {
      // Align legacy UI/UX role title with website "UX/UI Designer" branding
      await prisma.experience.updateMany({
        where: { role: "UI/UX Designer" },
        data: { role: "UX/UI Designer" },
      });
    }
  }

  // 5. Seed Academic
  if (Array.isArray(academics)) {
    const existing = await prisma.academic.count();
    if (existing === 0) {
      for (const a of academics) {
        await prisma.academic.create({
          data: {
            id: a.id,
            degree: a.degree,
            institution: a.institution,
            period: a.period,
            description: a.description,
            order: a.order || 0,
          },
        });
      }
      console.log(`Seeded ${academics.length} academic entries.`);
    }
  }

  // 6. Seed Skills (add any missing core portfolio skills without removing user edits)
  if (Array.isArray(skills)) {
    const existingSkills = await prisma.skill.findMany();
    const existingNames = new Set(
      existingSkills.map((s) => s.name.trim().toLowerCase())
    );
    let addedCount = 0;
    for (const s of skills) {
      if (!existingNames.has(s.name.trim().toLowerCase())) {
        await prisma.skill.create({
          data: {
            id: s.id,
            name: s.name,
            order: s.order ?? existingSkills.length + addedCount,
          },
        });
        addedCount++;
      }
    }
    if (addedCount > 0) {
      console.log(`Added ${addedCount} missing skills.`);
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('Seed error:', e);
    await prisma.$disconnect();
  });
