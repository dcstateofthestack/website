import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: { kind: 'github', repo: 'dcstateofthestack/website' },
  collections: {
    speakers: collection({
      label: 'Speakers',
      slugField: 'name',
      path: 'src/content/speakers/*',
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        title: fields.text({ label: 'Title & Company' }),
        bio: fields.text({ label: 'Bio', multiline: true }),
        talkName: fields.text({ label: 'Talk Name' }),
        photo: fields.image({
          label: 'Photo',
          directory: 'src/assets/speakers',
          publicPath: '/src/assets/speakers/',
        }),
        keynote: fields.checkbox({ label: 'Keynote', defaultValue: false }),
        order: fields.integer({
          label: 'Order',
          description: 'Carousel position for keynotes — lower numbers first; speakers without one come last, alphabetically.',
        }),
      },
    }),
    sponsors: collection({
      label: 'Sponsors',
      slugField: 'name',
      path: 'src/content/sponsors/*',
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        tier: fields.select({
          label: 'Tier',
          options: [
            { label: 'Platinum', value: 'platinum' },
            { label: 'Gold', value: 'gold' },
            { label: 'Silver', value: 'silver' },
            { label: 'Digital', value: 'digital' },
            { label: 'Closed Captioning', value: 'closed-caption' },
            { label: 'Lanyard', value: 'lanyard' },
            { label: 'Breakfast', value: 'breakfast' },
            { label: 'Lunch', value: 'lunch' },
            { label: 'Break', value: 'break' },
            { label: 'Social', value: 'social' },
            { label: 'Community', value: 'community' },
          ],
          defaultValue: 'gold',
        }),
        url: fields.url({ label: 'Website URL' }),
        logo: fields.image({
          label: 'Logo',
          directory: 'src/assets/sponsors',
          publicPath: '/src/assets/sponsors/',
        }),
      },
    }),
    eventsWeLove: collection({
      label: 'Events We Love',
      slugField: 'name',
      path: 'src/content/events-we-love/*',
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        description: fields.text({ label: 'Description', multiline: true }),
        date: fields.date({ label: 'Date' }),
        location: fields.text({ label: 'Location' }),
        url: fields.url({ label: 'Website URL' }),
        logo: fields.image({
          label: 'Logo',
          directory: 'src/assets/events-we-love',
          publicPath: '/src/assets/events-we-love/',
        }),
      },
    }),
    videos: collection({
      label: 'Videos',
      slugField: 'title',
      path: 'src/content/videos/*',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        speaker: fields.text({ label: 'Speaker(s)' }),
        youtubeId: fields.text({
          label: 'YouTube video ID',
          description: 'The 11-character ID after "watch?v=" in the YouTube URL.',
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[A-Za-z0-9_-]{11}$/,
              message: 'Must be the 11-character YouTube video ID (letters, numbers, - and _ only).',
            },
          },
        }),
        year: fields.integer({ label: 'Event year', defaultValue: 2026, validation: { isRequired: true } }),
        keynote: fields.checkbox({ label: 'Keynote', defaultValue: false }),
        order: fields.integer({
          label: 'Order',
          description: 'Position in the video grid — keynotes come first, then lower numbers first.',
        }),
      },
    }),
    organizers: collection({
      label: 'Organizers',
      slugField: 'name',
      path: 'src/content/organizers/*',
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        role: fields.select({
          label: 'Role',
          options: [
            { label: 'Co-Chair', value: 'co-chair' },
            { label: 'Organizer', value: 'organizer' },
            { label: 'Mascot', value: 'mascot' },
          ],
          defaultValue: 'organizer',
        }),
        company: fields.text({ label: 'Company' }),
        bio: fields.text({ label: 'Bio', multiline: true }),
        photo: fields.image({
          label: 'Photo',
          directory: 'src/assets/organizers',
          publicPath: '/src/assets/organizers/',
        }),
        socialLinks: fields.array(
          fields.object({
            platform: fields.select({
              label: 'Platform',
              options: [
                { label: 'Twitter / X', value: 'twitter' },
                { label: 'LinkedIn', value: 'linkedin' },
                { label: 'GitHub', value: 'github' },
                { label: 'Website', value: 'website' },
              ],
              defaultValue: 'linkedin',
            }),
            url: fields.url({ label: 'URL' }),
          }),
          {
            label: 'Social Links',
            itemLabel: (props) => props.fields.platform.value || 'Link',
          },
        ),
      },
    }),
  },
});
