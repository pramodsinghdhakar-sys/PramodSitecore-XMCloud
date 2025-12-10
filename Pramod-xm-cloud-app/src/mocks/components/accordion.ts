// @ts-nocheck
import type { AccordionProps } from '@/components/Accordion/accordion.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createAccordionProps = (overrides: Partial<AccordionProps> = {}): AccordionProps => {
  const { params: paramsOverride, ...restOverrides } = overrides;

  return {
    rendering: createMockRendering('Accordion'),
    params: createMockParams({
      initialVisibleItems: '3',
      ...(paramsOverride ?? {}),
    }),
    fields: {
      data: {
        datasource: {
          title: textFieldJson('What I should know about Bright Horizons'),
          subtitle: textFieldJson(
            'High-quality education and child care, trusted by parents and organizations around the world, made to fit the way people learn, live, and work today.'
          ),
          introductionText: richTextFieldJson(
            '<p>Bright Horizons is a global leader in early education, employer-sponsored childcare, and family support services. Through its website, BrightHorizons.com, the organization provides comprehensive information and resources for families, employers, and educators seeking high-quality childcare solutions, early learning programs, and workforce support offerings.</p>'
          ),
          faqItems: {
            results: [
              {
                question: textFieldJson("I've looked at other preschools in Massachusetts that have long waitlists. What if I want to enroll at a Massachusetts Bright Horizons center but space is not available?"),
                answer: richTextFieldJson(
                  '<p>You can select up to 3 Bright Horizons child care locations to be registered at, including the center you are most interested in. By registering, you are confirming your strong interest in all 3 centers. We will add you to our wait list and you will be offered a space as soon as one becomes available. While waiting for a space to become available at your first choice location, many families will choose to enroll at their 2nd or 3rd choice temporarily until space becomes available at the center they are most interested in. In many centers, a child currently enrolled at a Bright Horizons location has priority over the general community so enrolling at another location will not only solve your care needs but will also give you additional priority in getting into your 1st preference. Our goal is to accommodate families as soon as space allows. During the entire process, we will keep in touch with you regarding your status.</p>'
                ),
              },
              {
                question: textFieldJson('Can we start preschool at Bright Horizons in Massachusetts in the summer?'),
                answer: richTextFieldJson(
                  '<p>Yes! We have age-appropriate programs for <a href="https://www.brighthorizons.com/daycare/preschool" target="_blank">preschool</a>&nbsp;and <a href="https://www.brighthorizons.com/daycare/pre-kindergarten" target="_blank">Kindergarten Prep</a>&nbsp;that run year-round. Many families choose to begin a preschool program in the summer, before the rush of back-to-school in the fall.</p>'
                ),
              },
              {
                question: textFieldJson('What is the background check process for preschool staff at Bright Horizons Massachusetts?'),
                answer: richTextFieldJson(
                  '<p>Bright Horizons conducts a comprehensive background check on all prospective employees and frequent visitors. In Massachusetts, the state of MA Department of Youth and Families requires background checks for employees of a daycare or licensed child care facility.</p><p>Bright Horizons background checks consist of a county criminal record check for the past seven years performed in all counties that a person has lived, worked or attended school. In addition to the county criminal search, a sex offender search, OFAC search, and a social security verification trace are also conducted.</p>'
                ),
              },
              {
                question: textFieldJson('Are preschool staff at Bright Horizons in Massachusetts trained in CPR and First Aid?'),
                answer: richTextFieldJson(
                  '<p>All Bright Horizons Massachusetts staff are trained regularly in CPR /First Aid and Universal Precautions. You can feel confident that your child is safe and receiving the best care possible while in our care. Families of children in our care use the <a rel="noopener noreferrer" href="https://players.brightcove.net/6415775519001/B0XIuJgAM_default/index.html?videoId=6340771526112" target="_blank">MyBrightDay app</a> to get photos, real-time updates on care, learning, and milestones, and stay up to date on important notifications.</p>'
                ),
              },
              {
                question: textFieldJson('What do children learn in Massachusetts preschool?'),
                answer: richTextFieldJson(
                  '<p>In the preschool program at Bright Horizons, we focus our daily experiences on comprehensive, optimum development of each child: mind, body, social self, and character. Here\'s how we do it:</p><br><br><p>Preparing Children for Success in Life by:</p><ol><li>Approaching life as an invitation to learn</li><li>Becoming a confident and competent lifelong learner</li><li>Becoming a confident and competent user of technology</li><li>Developing emotional intelligence: personal power and social skills</li></ol><br><br><p>Preparation for Academic Excellence by:</p><ol><li>Developing the social and cognitive skills necessary for school success</li><li>Achieving excellence in language and literacy</li><li>Developing an engaged, reflective, inquisitive mind and appreciation of science</li><li>Achieving excellence in logical/mathematical understanding</li></ol><br><br><div>Providing a Rich and Rewarding Childhood by focusing on:</div><ol><li>Happy days</li><li>Wonderful relationships</li><li>A World of experience</li></ol>'
                ),
              },
              {
                question: textFieldJson('How much does preschool in Massachusetts cost?'),
                answer: richTextFieldJson(
                  '<p>Preschool tuition in Massachusetts is dependent upon your child\'s age, developmental level, and the location of the school you have chosen. To get a customized tuition quote for Bright Horizons in Massachusetts, please call or visit a center to learn more. Our center staff can talk through your family\'s needs to help calculate what tuition would look like for you.</p>'
                ),
              },
              {
                question: textFieldJson('How can I find child care when my preschool in Massachusetts is closed?'),
                answer: richTextFieldJson(
                  '<p>Having a sitter or two familiar with your family can be extremely helpful when you need back-up care. With the Sittercity app, you can search for local babysitters and nannies or post a job detailing your needs and have interested <a rel="noopener noreferrer" href="https://www.sittercity.com/child-care/ma" target="_blank">child care providers</a> reach out directly to you. Sittercity has built-in screening tools to give you the control to hire with ease and confidence. This includes secure messaging, interview booking, professional references, and running background checks.</p>'
                ),
              },
              {
                question: textFieldJson('Does Bright Horizons have summer preschool in Massachusetts?'),
                answer: richTextFieldJson(
                  '<p>We have a partnership with <a rel="noopener noreferrer" href="https://steveandkatescamp.com/locations/" target="_blank">Steve and Kate\'s camp locations</a>&nbsp;as well as our <a href="https://www.brighthorizons.com/daycare/summer-camp">Summer Explorations</a>&nbsp;programs for children&nbsp;ages 3-5 and 6-12.</p>'
                ),
              },
            ],
          },
          loadMoreButtonText: textFieldJson('Load More'),
          loadMoreEnabled: textFieldJson('1'),
          backgroundColor: textFieldJson('#F9E244'),
        },
      },
    },
    ...restOverrides,
  };
};

export const createAccordionMock = createAccordionProps;
