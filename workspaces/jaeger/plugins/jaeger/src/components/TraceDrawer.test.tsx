/*
 * Copyright 2026 The Backstage Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { renderInTestApp } from '@backstage/test-utils';
import userEvent from '@testing-library/user-event';
import { Span } from '@backstage-community/plugin-jaeger-common';
import { TraceDrawer } from './TraceDrawer';

const trace = {
  traceID: 'trace-1',
  spans: [
    {
      spanID: 'span-1',
      processID: 'p1',
      operationName: 'GET /items',
      startTime: 1700000000000000,
      duration: 1500,
    } as unknown as Span,
  ],
  processes: { p1: { serviceName: 'items-service', tags: [] } },
};

describe('TraceDrawer', () => {
  it('opens the trace details from the trace id button', async () => {
    const rendered = await renderInTestApp(
      <TraceDrawer open={false} trace={trace} />,
    );

    expect(rendered.queryByText('Trace Details')).not.toBeInTheDocument();

    await userEvent.click(
      await rendered.findByRole('button', { name: 'trace-1' }),
    );

    expect(await rendered.findByText('Trace Details')).toBeInTheDocument();
    expect(rendered.getByText('Trace Id: trace-1')).toBeInTheDocument();
    expect(rendered.getByText('Span Count: 1')).toBeInTheDocument();
    expect(rendered.getByText('items-service')).toBeInTheDocument();
    expect(rendered.getByText('GET /items')).toBeInTheDocument();
  });
});
