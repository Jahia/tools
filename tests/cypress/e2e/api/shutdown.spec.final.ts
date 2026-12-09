import {disableLogMarker} from '@jahia/cypress';

describe('Shutdown via API - mutation.admin.jahia.shutdown', () => {
    it('Shutdown success', function () {
        // This test must be the last test for obvious reasons
        // The end-of-test log markers run Groovy on Jahia, which is down by then
        disableLogMarker();
        cy.apollo({
            mutationFile: 'shutdown.graphql',
            variables: {
                timeout: 100
            }
        })
            .its('data.admin.jahia.shutdown')
            .should('eq', true);
    });
});
