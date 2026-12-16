/*
 * Copyright 2024 The Backstage Authors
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

import { useState } from 'react';

import { Button, Dialog, DialogBody, DialogHeader, Text } from '@backstage/ui';
import { Span, Process } from '@backstage-community/plugin-jaeger-common';
import { SpansTable } from './SpansTable';

type Trace = {
  traceID: string;
  spans: Span[];
  processes: Record<string, Process>;
};

type TraceDrawerProps = {
  open: boolean;
  trace: Trace;
};

export const TraceDrawer = ({ open, trace }: TraceDrawerProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(open ?? false);

  return (
    <>
      <Button variant="tertiary" onPress={() => setIsOpen(true)}>
        {trace.traceID}
      </Button>
      <Dialog
        isOpen={isOpen}
        isDismissable
        onOpenChange={setIsOpen}
        width="80vw"
      >
        <DialogHeader>Trace Details</DialogHeader>
        <DialogBody>
          <Text as="p" variant="body-medium">
            Trace Id: {trace.traceID}
          </Text>
          <Text as="p" variant="body-medium">
            Span Count: {trace.spans.length}
          </Text>
          <SpansTable spans={trace.spans} processes={trace.processes} />
        </DialogBody>
      </Dialog>
    </>
  );
};
